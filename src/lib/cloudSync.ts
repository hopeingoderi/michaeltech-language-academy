import { supabase } from './supabase';

import type { MemoryRecord } from '../components/learning/reviewScheduler';
import type { MemoryData } from '../components/learning/memoryStore';

export async function getCurrentUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error('Benutzer nicht angemeldet.');
  }

  return data.user.id;
}

export async function loadLessonProgress(expectedUserId?: string): Promise<string[]> {
  const userId = await getCurrentUserId();
  if (expectedUserId && userId !== expectedUserId) throw new Error("Account changed");

  const { data, error } = await supabase
    .from('lesson_progress')
    .select('lesson_id')
    .eq('user_id', userId);

  if (error) {
    throw error;
  }

  return (data ?? []).map(row => row.lesson_id);
}

export async function saveLessonProgress(
  lessonId: string,
  expectedUserId?: string
): Promise<void> {
  const userId = await getCurrentUserId();
  if (expectedUserId && userId !== expectedUserId) throw new Error("Account changed");

  const { error } = await supabase
    .from('lesson_progress')
    .upsert(
      {
        user_id: userId,
        lesson_id: lessonId
      },
      {
        onConflict: 'user_id,lesson_id',
        ignoreDuplicates: true
      }
    );

  if (error) {
    throw error;
  }
}

export async function resetLessonProgress(expectedUserId: string): Promise<void> {
  const userId = await getCurrentUserId();
  if (userId !== expectedUserId) throw new Error('Account changed');
  const { error } = await supabase.from('lesson_progress').delete().eq('user_id', userId);
  if (error) throw error;
}
export async function loadExerciseResults(
  expectedUserId: string
): Promise<Record<string, number>> {
  const userId = await getCurrentUserId();

  if (userId !== expectedUserId) {
    throw new Error('Account changed');
  }

  const { data, error } = await supabase
    .from('exercise_results')
    .select('exercise_id, best_score')
    .eq('user_id', userId);

  if (error) throw error;

  const results: Record<string, number> = {};

  for (const row of data ?? []) {
    results[row.exercise_id] = row.best_score;
  }

  return results;
}

export async function saveExerciseResult(
  exerciseId: string,
  bestScore: number,
  expectedUserId: string
): Promise<void> {
  const userId = await getCurrentUserId();

  if (userId !== expectedUserId) {
    throw new Error('Account changed');
  }

  if (!Number.isInteger(bestScore) || bestScore < 0) {
    throw new Error('Invalid exercise score');
  }

  const { error } = await supabase
    .from('exercise_results')
    .upsert(
      {
        user_id: userId,
        exercise_id: exerciseId,
        best_score: bestScore,
        updated_at: new Date().toISOString()
      },
      {
        onConflict: 'user_id,exercise_id'
      }
    );

  if (error) throw error;
}
export async function loadVocabularyProgress(
  expectedUserId: string
): Promise<MemoryData> {
  const userId = await getCurrentUserId();

  if (userId !== expectedUserId) {
    throw new Error('Account changed');
  }

  const results: MemoryData = Object.create(null);
  const pageSize = 500;

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase
      .from('vocabulary_progress')
      .select(
        'card_key, repetitions, interval_days, last_review, next_review, difficulty'
      )
      .eq('user_id', userId)
      .order('card_key', { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (error) throw error;

    const rows = data ?? [];

    for (const row of rows) {
      results[row.card_key] = {
        repetitions: row.repetitions,
        interval: row.interval_days,
        lastReview: Number(row.last_review),
        nextReview: Number(row.next_review),
        difficulty: row.difficulty
      };
    }

    if (rows.length < pageSize) break;
  }

  if (await getCurrentUserId() !== expectedUserId) {
    throw new Error('Account changed');
  }

  return results;
}

export async function saveVocabularyProgress(
  cardKey: string,
  record: MemoryRecord,
  expectedUserId: string
): Promise<void> {
  const userId = await getCurrentUserId();

  if (userId !== expectedUserId) {
    throw new Error('Account changed');
  }

  if (
    !cardKey ||
    !Number.isSafeInteger(record.repetitions) ||
    record.repetitions < 0 ||
    !Number.isFinite(record.interval) ||
    record.interval < 0 ||
    record.interval > 365 ||
    !Number.isSafeInteger(record.lastReview) ||
    !Number.isSafeInteger(Math.round(record.nextReview)) ||
    record.lastReview < 0 ||
    record.nextReview < record.lastReview ||
    !['again', 'hard', 'good', 'easy'].includes(record.difficulty)
  ) {
    throw new Error('Invalid vocabulary progress');
  }

  const { error } = await supabase
    .from('vocabulary_progress')
    .upsert(
      {
        user_id: userId,
        card_key: cardKey,
        repetitions: record.repetitions,
        interval_days: record.interval,
        last_review: record.lastReview,
        next_review: Math.round(record.nextReview),
        difficulty: record.difficulty
      },
      {
        onConflict: 'user_id,card_key'
      }
    );

  if (error) throw error;
}