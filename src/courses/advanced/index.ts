import { germanAdvanced } from './de';
import { englishAdvanced } from './en';
import { frenchAdvanced } from './fr';
import type { AdvancedLesson } from './types';
export const advancedLessons: AdvancedLesson[] = [...germanAdvanced, ...englishAdvanced, ...frenchAdvanced];
