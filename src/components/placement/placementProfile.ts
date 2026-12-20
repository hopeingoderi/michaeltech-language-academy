import { restorePlacement, PLACEMENT_VERSION, type PlacementResult, type StageScore } from './placementEngine';
import type { PlacementCourse } from './placementBank';

export const PLACEMENT_COURSES = ['de', 'en', 'fr'] as const;
export type PlacementLatest = Partial<Record<PlacementCourse, PlacementResult>>;
export type PlacementSyncState = 'loading' | 'syncing' | 'ready' | 'error';
export type AttemptState = 'synced' | 'pending' | 'unsaved';
export type PlacementSnapshot = {
  latest: PlacementLatest;
  state: PlacementSyncState;
  confirmed: ReadonlySet<string>;
  durable: ReadonlySet<string>;
  pendingCount: number;
};
export interface PlacementTransport {
  latest: (userId: string) => Promise<PlacementLatest>;
  insert: (userId: string, result: PlacementResult) => Promise<void>;
}

export function parsePlacement(raw: unknown): PlacementResult | null {
  if (!raw || typeof raw !== 'object') return null;
  const x = raw as Partial<PlacementResult>;
  if (x.version !== PLACEMENT_VERSION || !PLACEMENT_COURSES.includes(x.course as PlacementCourse)
      || typeof x.completedAt !== 'string' || !Number.isFinite(Date.parse(x.completedAt))
      || !Array.isArray(x.scores) || x.scores.some(s => !s || typeof s !== 'object')) return null;
  return restorePlacement(x.course as PlacementCourse, x.scores.map(s => ({level:s.level, correct:s.correct})) as StageScore[], new Date(x.completedAt));
}
export function attemptKey(r: PlacementResult): string {
  return JSON.stringify([r.course, r.completedAt, r.scores.map(s => s.correct)]);
}
export function newest(a?: PlacementResult, b?: PlacementResult): PlacementResult | undefined {
  if (!a) return b;
  if (!b) return a;
  return a.completedAt > b.completedAt ? a : b;
}
export function resultState(snapshot: PlacementSnapshot, r: PlacementResult): AttemptState {
  const key = attemptKey(r);
  return snapshot.confirmed.has(key) ? 'synced' : snapshot.durable.has(key) ? 'pending' : 'unsaved';
}

export function createPlacementProfile(
  userId: string, transport: PlacementTransport, storage: Storage | null,
  publish: (snapshot: PlacementSnapshot) => void
) {
  const cachePrefix = `mt-placement:${PLACEMENT_VERSION}:${userId}:`;
  const queuePrefix = `mt-placement-pending:${PLACEMENT_VERSION}:${userId}:`;
  const queue = new Map<string, PlacementResult>();
  const confirmed = new Set<string>();
  const durable = new Set<string>();
  let latest: PlacementLatest = {};
  let state: PlacementSyncState = 'loading';
  let running = false;
  let rerun = false;
  function emit() {
    publish({ latest: {...latest}, state, confirmed: new Set(confirmed), durable: new Set(durable), pendingCount: queue.size });
  }
  function read(key: string) {
    try { return parsePlacement(JSON.parse(storage?.getItem(key) || 'null')); } catch { return null; }
  }
  function queueKey(r: PlacementResult) { return queuePrefix + encodeURIComponent(attemptKey(r)); }
  function remember(r: PlacementResult) {
    latest[r.course] = newest(latest[r.course], r);
  }
  function cache(r: PlacementResult) {
    const key = cachePrefix + r.course;
    const previous = read(key);
    if (previous && previous.completedAt > r.completedAt) { remember(previous); return; }
    try { storage?.setItem(key, JSON.stringify(r)); } catch { /* pending record is kept separately */ }
  }
  function scan() {
    // Restore pending records independently of the latest-result cache.
    try {
      const keys = Array.from({length: storage?.length || 0}, (_,i) => storage?.key(i));
      for (const key of keys) {
        if (!key?.startsWith(queuePrefix)) continue;
        const r = read(key);
        if (!r || key !== queueKey(r)) continue;
        const id = attemptKey(r);
        if (!confirmed.has(id)) { queue.set(id,r); durable.add(id); remember(r); }
        else { try { storage?.removeItem(key); } catch { /* harmless */ } }
      }
    } catch { /* storage unavailable; cloud still works */ }
    for (const course of PLACEMENT_COURSES) {
      const r = read(cachePrefix + course);
      if (r && r.course === course) remember(r);
    }
  }
  function confirm(r: PlacementResult) {
    const key = attemptKey(r);
    confirmed.add(key);
    queue.delete(key);
    durable.delete(key);
    // Cache before removing pending: a successfully uploaded result can survive reload offline.
    cache(r);
    try { storage?.removeItem(queueKey(r)); } catch { /* insert is idempotent */ }
  }
  async function sync(): Promise<void> {
    if (running) { rerun = true; return; }
    running = true;
    state = 'syncing'; emit();
    try {
      do {
        rerun = false;
        scan();
        const remote = await transport.latest(userId);
        for (const course of PLACEMENT_COURSES) {
          const legacy = read(cachePrefix + course);
          const r = remote[course];
          // Import V13.1's account-scoped local result before replacing the cache.
          // Persist the legacy attempt independently in case the network fails.
          if (legacy && legacy.course === course && (!r || attemptKey(legacy) !== attemptKey(r)) && !confirmed.has(attemptKey(legacy))) {
            const id = attemptKey(legacy);
            queue.set(id, legacy);
            try { if (storage) { storage.setItem(queueKey(legacy), JSON.stringify(legacy)); durable.add(id); } } catch { /* keep in memory */ }
          }
          if (r) { confirm(r); remember(r); }
        }
        for (const r of [...queue.values()]) {
          await transport.insert(userId, r);
          confirm(r);
          remember(r);
          emit();
        }
        const current = await transport.latest(userId);
        for (const course of PLACEMENT_COURSES) {
          const r = current[course];
          if (r) { confirm(r); remember(r); }
        }
        scan();
      } while (rerun || queue.size > 0);
      state = 'ready';
    } catch {
      // Keep every pending result. Retry on focus, reconnect, or a manual request.
      state = 'error';
    } finally { running = false; emit(); }
  }
  function submit(r: PlacementResult) {
    const verified = parsePlacement(r);
    if (!verified) return;
    const id = attemptKey(verified);
    queue.set(id, verified);
    remember(verified);
    try {
      if (storage) {
        storage.setItem(queueKey(verified), JSON.stringify(verified));
        durable.add(id);
      }
    } catch { /* retain in memory; show not saved until server confirms */ }
    cache(verified);
    emit();
    void sync();
  }
  scan(); emit();
  return { submit, sync };
}
