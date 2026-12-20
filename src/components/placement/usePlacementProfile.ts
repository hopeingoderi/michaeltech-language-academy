import { useEffect, useRef, useState } from 'react';
import { createPlacementProfile, type PlacementSnapshot } from './placementProfile';
import { placementTransport } from './placementCloud';
import type { PlacementResult } from './placementEngine';

export function usePlacementProfile(userId: string | null) {
  const [snapshot, setSnapshot] = useState<PlacementSnapshot>(() => ({
    latest:{}, state:'loading', confirmed:new Set(), durable:new Set(), pendingCount:0
  }));
  const controller = useRef<ReturnType<typeof createPlacementProfile> | null>(null);
  useEffect(() => {
    if (!userId) return;
    let active = true;
    let storage: Storage | null = null;
    try { storage = window.localStorage; } catch { /* cloud still works */ }
    const instance = createPlacementProfile(userId, placementTransport, storage, s => {
      if (active) setSnapshot(s);
    });
    controller.current = instance;
    const refresh = () => { if (active) void instance.sync(); };
    const visible = () => { if (document.visibilityState === 'visible') refresh(); };
    const storageChanged = (e: StorageEvent) => {
      if (e.key?.startsWith('mt-placement-pending:pilot-1:' + userId + ':') && e.newValue) refresh();
    };
    refresh();
    window.addEventListener('online', refresh);
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', storageChanged);
    document.addEventListener('visibilitychange', visible);
    return () => {
      active = false;
      controller.current = null;
      window.removeEventListener('online', refresh);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', storageChanged);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [userId]);
  return {
    ...snapshot,
    submit: (r: PlacementResult) => controller.current?.submit(r),
    retry: () => { void controller.current?.sync(); }
  };
}
