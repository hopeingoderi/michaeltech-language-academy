export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface MemoryRecord {
  repetitions: number;
  interval: number;
  lastReview: number;
  nextReview: number;
  difficulty: Rating;
}

const DAY = 24 * 60 * 60 * 1000;

export function scheduleReview(
  previous: MemoryRecord | undefined,
  rating: Rating
): MemoryRecord {
  const now = Date.now();
  const oldInterval = previous?.interval ?? 0;

  let interval: number;

  switch (rating) {
    case 'again':
      interval = 10 / 1440;
      break;
    case 'hard':
      interval = 1;
      break;
    case 'good':
      interval = Math.max(
        1, Math.round(oldInterval * 2.5)
      );
      break;
    case 'easy':
      interval = Math.max(
        3, Math.round(oldInterval * 3.5)
      );
      break;
  }

  interval = Math.min(interval, 365);

  return {
    repetitions: (previous?.repetitions ?? 0) + 1,
    interval,
    lastReview: now,
    nextReview: now + interval * DAY,
    difficulty: rating
  };
}