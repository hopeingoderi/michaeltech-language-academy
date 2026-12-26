import { lazy, type ComponentType } from 'react';
import type { FoundationLesson } from '../courses/foundation';
import type { AdvancedLesson } from '../courses/advanced/types';
import type { FoundationSource } from '../courses/lessonCatalog';
import type { Course } from '../courses/catalog';

type RouteProps = {
  lessonId:string;
  onPlacement?:()=>void;
  recommendation?:string;
  userId:string;
  onBack:()=>void;
  onComplete:()=>void;
};
type ViewerProps<L> = Omit<RouteProps,'lessonId'> & {lesson:L};

// Defined once at module scope: React caches the resolved component. The
// viewer and its relevant curriculum file download in parallel on first use.
function lazyLesson<L extends {id:string}>(
  loadView:()=>Promise<{default:ComponentType<ViewerProps<L>>}>,
  loadData:()=>Promise<readonly L[]>
) {
  return lazy(async ()=>{
    const [{default:Viewer},lessons] = await Promise.all([loadView(),loadData()]);
    function LessonRoute({lessonId,...props}:RouteProps) {
      const lesson=lessons.find(l=>l.id===lessonId);
      if(!lesson) throw new Error('Lesson not found: '+lessonId);
      return <Viewer {...props} lesson={lesson}/>;
    }
    return {default:LessonRoute};
  });
}

const foundationViewer = ()=>import('./FoundationViewer');
const advancedViewer = ()=>import('./AdvancedLessonViewer');

export const foundationViews = {
  foundation: lazyLesson<FoundationLesson>(foundationViewer,()=>import('../courses/foundation').then(m=>m.foundation)),
  foundation2: lazyLesson<FoundationLesson>(foundationViewer,()=>import('../courses/foundation2').then(m=>m.foundation2)),
  foundation3: lazyLesson<FoundationLesson>(foundationViewer,()=>import('../courses/foundation3').then(m=>m.foundation3))
} satisfies Record<FoundationSource,ReturnType<typeof lazyLesson<FoundationLesson>>>;

export const advancedViews = {
  de: lazyLesson<AdvancedLesson>(advancedViewer,()=>import('../courses/advanced/de').then(m=>m.germanAdvanced)),
  en: lazyLesson<AdvancedLesson>(advancedViewer,()=>import('../courses/advanced/en').then(m=>m.englishAdvanced)),
  fr: lazyLesson<AdvancedLesson>(advancedViewer,()=>import('../courses/advanced/fr').then(m=>m.frenchAdvanced))
} satisfies Record<Course,ReturnType<typeof lazyLesson<AdvancedLesson>>>;
