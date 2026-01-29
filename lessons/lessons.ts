import { Problem } from "@/app/practice/config";

export type LessonMeta = {
  title: string,
  description: string,
  exercises?: Problem[],
};

export type LessonMetaEntry = {
  id: string,
  meta: {
    title: string,
    description: string,
    exercises?: Problem[],
  },
};

export type LessonCategory = 'add' | 'mul' | 'squ';
export const categories: LessonCategory[] = ['add', 'mul', 'squ'];

export const getCategoryFromPath = (path: string): LessonCategory =>
  path.split('/')[0] as LessonCategory;

export const getLessonsByCategory = (category: LessonCategory) =>
  Object.entries(allLessons).filter(([, path]) =>
    getCategoryFromPath(path) === category
  );

export const getLessonById = (id: string) => allLessons[id];

export const allLessons: Record<string, string> = {
  // ADDITION
  'as73w': 'add/01-intro',
  'GIG2s': 'add/02-basics',
  'izM2C': 'add/03-afawe',
  'ym4jU': 'add/04-practice',

  // MULTIPLICATION
  'LFg7m': 'mul/01-intro',
  'tYLGI': 'mul/02-distributive-law',

  // SQUARES
  'wXkdx': 'squ/01-intro',
};
