export interface Problem {
  expression: string;
  hint?: string;
}

export const exerciseModeValues = ['practice', 'lesson', 'battle'] as const;
export type ExerciseMode = typeof exerciseModeValues[number];

export type CourseCategory = 'add' | 'mul' | 'squ';
export const categories: CourseCategory[] = ['add', 'mul', 'squ'];
export const defaultCourse: CourseCategory = 'add';

export type LessonMeta = {
  title: string,
  description: string,
  exercises?: Problem[],
};

export type LessonMetaEntry = {
  id: string,
  nextId: string | null, // ID of the following lesson
  course: string | null,
  meta: {
    title: string,
    description: string,
    exercises?: Problem[],
  },
};
