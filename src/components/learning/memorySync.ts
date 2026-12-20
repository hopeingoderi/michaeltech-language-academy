import { loadVocabularyProgress, saveVocabularyProgress } from '../../lib/cloudSync';
import { loadMemory, mergeMemory, type MemoryData } from './memoryStore';
import { scheduleReview, type MemoryRecord, type Rating } from './reviewScheduler';

const PREFIX = 'michaeltech-memory-v3';
const jobs = new Map<string, Promise<void>>();

export interface MemorySnapshot {
  records: MemoryData;
  pending: MemoryData;
}

function key(userId: string): string {
  if (!userId.trim()) throw new Error('Invalid user ID');
  return PREFIX + ':' + userId;
}

function checkedData(value: unknown): MemoryData {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Invalid memory cache');
  }
  const result: MemoryData = Object.create(null);
  for (const [cardKey, entry] of Object.entries(value)) {
    const record = entry as MemoryRecord;
    if (
      !cardKey || !record || typeof record !== 'object' ||
      !Number.isSafeInteger(record.repetitions) || record.repetitions < 0 ||
      !Number.isFinite(record.interval) || record.interval < 0 || record.interval > 365 ||
      !Number.isSafeInteger(record.lastReview) || record.lastReview < 0 ||
      !Number.isFinite(record.nextReview) || record.nextReview < record.lastReview ||
      !['again', 'hard', 'good', 'easy'].includes(record.difficulty)
    ) {
      throw new Error('Invalid memory record');
    }
    result[cardKey] = record;
  }
  return result;
}

export function readMemorySnapshot(userId: string): MemorySnapshot {
  const raw = localStorage.getItem(key(userId));
  if (raw === null) {
    // Only read the account's earlier cache. Never read or migrate the shared v1 store.
    return { records: checkedData(loadMemory(userId)), pending: Object.create(null) };
  }
  const parsed = JSON.parse(raw);
  return { records: checkedData(parsed.records), pending: checkedData(parsed.pending) };
}

function persist(userId: string, snapshot: MemorySnapshot): void {
  // One storage write: the review and its upload queue cannot be split.
  localStorage.setItem(key(userId), JSON.stringify(snapshot));
}

export function recordMemoryReview(
  userId: string,
  cardKey: string,
  rating: Rating
): MemorySnapshot {
  if (!cardKey) throw new Error('Invalid card key');
  const snapshot = readMemorySnapshot(userId);
  const previous = snapshot.records[cardKey];
  // A background sync or another tab may already have reviewed this card.
  if (previous && previous.nextReview > Date.now()) return snapshot;
  const record = scheduleReview(previous, rating);
  record.nextReview = Math.round(record.nextReview);
  snapshot.records[cardKey] = record;
  snapshot.pending[cardKey] = record;
  persist(userId, snapshot);
  return snapshot;
}

function reconcile(userId: string, cloud: MemoryData): MemorySnapshot {
  const latest = readMemorySnapshot(userId);
  const records = mergeMemory(latest.records, cloud);
  const pending: MemoryData = Object.create(null);
  for (const [cardKey, record] of Object.entries(latest.pending)) {
    const remote = cloud[cardKey];
    // Only a confirmed, equal or newer server record acknowledges a pending review.
    if (!remote || remote.lastReview < record.lastReview) {
      pending[cardKey] = record;
      if (!records[cardKey] || records[cardKey].lastReview < record.lastReview) {
        records[cardKey] = record;
      }
    }
  }
  const snapshot = { records, pending };
  persist(userId, snapshot);
  return snapshot;
}

async function sync(userId: string): Promise<void> {
  const cloud = await loadVocabularyProgress(userId);
  const snapshot = reconcile(userId, cloud);
  const queued = Object.entries(snapshot.pending);
  if (queued.length === 0) return;

  for (const [cardKey, record] of queued) {
    const latest = readMemorySnapshot(userId).pending[cardKey];
    // Skip superseded queue entries; the new rating remains pending for the next sync.
    if (!latest || latest.lastReview !== record.lastReview) continue;
    await saveVocabularyProgress(cardKey, record, userId);
  }
  // Read back the actual server result. The database may retain a newer review.
  reconcile(userId, await loadVocabularyProgress(userId));
}

// Serialize sync work per account, including across lesson remounts in this tab.
export function synchronizeMemory(userId: string): Promise<void> {
  const running = jobs.get(userId);
  if (running) return running;
  const job: Promise<void> = sync(userId).finally(() => {
    if (jobs.get(userId) === job) jobs.delete(userId);
  });
  jobs.set(userId, job);
  return job;
}
