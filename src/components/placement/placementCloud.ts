import { supabase } from '../../lib/supabase';
import { getCurrentUserId } from '../../lib/cloudSync';
import { PLACEMENT_VERSION, type PlacementResult } from './placementEngine';
import { PLACEMENT_COURSES, attemptKey, parsePlacement, type PlacementLatest, type PlacementTransport } from './placementProfile';

async function assertOwner(id: string) {
  if (await getCurrentUserId() !== id) throw new Error('Placement account changed');
}
function decode(row: {course: unknown; completed_at: unknown; scores: unknown; test_version: unknown}): PlacementResult {
  const r = parsePlacement({course: row.course, completedAt: row.completed_at, scores: row.scores, version: row.test_version});
  if (!r) throw new Error('Invalid placement record');
  return r;
}
export const placementTransport: PlacementTransport = {
  async latest(id) {
    await assertOwner(id);
    const results = await Promise.all(PLACEMENT_COURSES.map(async course => {
      const {data, error} = await supabase.from('placement_attempts')
        .select('course,test_version,completed_at,scores').eq('user_id', id)
        .eq('test_version', PLACEMENT_VERSION).eq('course', course)
        .order('completed_at', {ascending:false}).limit(1).maybeSingle();
      if (error) throw error;
      return data ? decode(data) : null;
    }));
    await assertOwner(id);
    const latest: PlacementLatest = {};
    for (const r of results) if (r) latest[r.course] = r;
    return latest;
  },
  async insert(id, r) {
    await assertOwner(id);
    const {error} = await supabase.from('placement_attempts').upsert({
      user_id: id, course: r.course, test_version: r.version, completed_at: r.completedAt, scores: r.scores
    }, {onConflict:'user_id,course,test_version,completed_at',ignoreDuplicates:true});
    if (error) throw error;
    // A retry after a lost response is safe, but do not mark a conflicting record as saved.
    const {data, error: readError} = await supabase.from('placement_attempts')
      .select('course,test_version,completed_at,scores').eq('user_id',id)
      .eq('course',r.course).eq('test_version',r.version).eq('completed_at',r.completedAt).single();
    if (readError || !data || attemptKey(decode(data)) !== attemptKey(r)) throw new Error('Placement confirmation failed');
    await assertOwner(id);
  },
};
