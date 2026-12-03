import { supabase } from './supabase';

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