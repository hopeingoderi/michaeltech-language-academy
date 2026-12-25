import type { FoundationLesson } from '../foundation';
import type { ExerciseQuestion } from '../../components/learning/exerciseChoices';
export type AdvancedLevel = 'B1' | 'B2' | 'C1' | 'C2';
export type AdvancedLesson = Omit<FoundationLesson, 'exercises'> & {
  level: AdvancedLevel;
  objectives: string[];
  modelResponse: string;
  checklist: string[];
  exercises: ExerciseQuestion[];
};
