import { completedLessons, users } from '@/db/schema';
import { InferSelectModel } from 'drizzle-orm';

export interface Problem {
  expression: string;
  answer?: string;
  hint?: string;
};

export const exerciseModeValues = ['practice', 'lesson', 'battle'] as const;
export type ExerciseMode = typeof exerciseModeValues[number];

export type CourseCategory = 'add' | 'mul' | 'squ';
export const courseCategories: CourseCategory[] = ['mul', 'squ', 'add'];
export const defaultCourse: CourseCategory = 'mul';

export type BattleMode = 'survival' | 'quickfire';
export const battleModes = ['survival', 'quickfire'];

export type BattleStatus = 'active' | 'finished';
export const battleStatuses = ['active', 'finished'];

export type LessonMeta = {
  title: string,
  description: string,
  exercises?: Problem[],
};

export type LessonMetaEntry = {
  id: string,
  nextId: string | null, // id of the following lesson
  course: string | null,
  meta: {
    title: string,
    description: string,
    exercises?: Problem[],
  },
};

export type PageSearchParamsProps = {
  searchParams?: Record<string, string | string[] | undefined> | Promise<Record<string, string | string[] | undefined>>
};

// types from db
export type CompletedLessonSelectModel = InferSelectModel<typeof completedLessons>;
export type UserSelectModel = InferSelectModel<typeof users>;
