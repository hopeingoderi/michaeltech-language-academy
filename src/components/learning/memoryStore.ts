import type { MemoryRecord } from './reviewScheduler';

const STORAGE_KEY = 'michaeltech-memory-v1';

export type MemoryData = Record<string, MemoryRecord>;

export function loadMemory(): MemoryData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveMemory(
  data: MemoryData
): boolean {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );
    return true;
  } catch {
    return false;
  }
}