
import type { MemoryRecord } from './reviewScheduler';

const LEGACY_STORAGE_KEY = 'michaeltech-memory-v1';
const USER_STORAGE_PREFIX = 'michaeltech-memory-v2';

export type MemoryData = Record<string, MemoryRecord>;

function getStorageKey(userId?: string): string {
  if (userId === undefined) {
    return LEGACY_STORAGE_KEY;
  }

  if (!userId.trim()) {
    throw new Error('Invalid user ID');
  }

  return `${USER_STORAGE_PREFIX}:${userId}`;
}

export function loadMemory(
  userId?: string
): MemoryData {
  try {
    const raw = localStorage.getItem(
      getStorageKey(userId)
    );

    if (!raw) return {};

    const parsed = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    return parsed as MemoryData;
  } catch {
    return {};
  }
}

export function saveMemory(
  data: MemoryData,
  userId?: string
): boolean {
  try {
    localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(data)
    );

    return true;
  } catch {
    return false;
  }
}

export function mergeMemory(
  local: MemoryData,
  cloud: MemoryData
): MemoryData {
  const merged: MemoryData = Object.create(null);

  for (const [key, record] of Object.entries(local)) {
    merged[key] = record;
  }

  for (const [key, record] of Object.entries(cloud)) {
    const existing = merged[key];

    if (
      !existing ||
      record.lastReview >= existing.lastReview
    ) {
      merged[key] = record;
    }
  }

  return merged;
}
