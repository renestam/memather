import { Problem } from "@/types/problem";

export type LessonMeta = {
  title: string,
  description: string,
  exercises?: Problem[],
};

export type LessonMetaEntry = {
  id: string,
  nextId?: string, // ID of the following lesson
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
  Object.entries(allLessonPaths).filter(([, path]) =>
    getCategoryFromPath(path) === category
  );

export const getLessonById = (id: string) => allLessonPaths[id];
export const getNextLessonIdById = (id: string) => {
  const category = getCategoryFromPath(getLessonById(id));
  const lessons = getLessonsByCategory(category);
  const index = lessons.findIndex(([lessonId]) => lessonId === id);
  if (index === -1 || index + 1 >= lessons.length) return undefined;
  return lessons[index + 1][0];
};

export const allLessonPaths: Record<string, string> = {
  // ADDITION
  'ykDCv': 'add/01-intro',
  '2jIfT': 'add/02-small-numbers',
  'vGH3j': 'add/03-doubles',
  'vZQue': 'add/04-make-10',
  'stJnG': 'add/05-adding-teens',
  'yAuD6': 'add/06-crossing-10',
  'JBxnO': 'add/07-two-digit-numbers',
  'Gihde': 'add/08-two-digit-carrying',
  'vz4ab': 'add/09-rounding-to-tens',
  'W6UbC': 'add/10-splitting-big-numbers',
  'An3gP': 'add/11-front-to-back',
  'dAr6l': 'add/12-zeros-and-place-value',
  '653RA': 'add/13-chunking',
  'Kc8yT': 'add/14-aggressive-rounding',
  'aJq6F': 'add/15-compensation',
  '10Uau': 'add/16-three-numbers',
  'bY3zw': 'add/17-running-totals',
  'xgeTh': 'add/18-six-digits',
  'UCOGZ': 'add/19-eight-digits',
  'zDUJK': 'add/20-mastery',

  // MULTIPLICATION
  'xJaKp': 'mul/01-intro',
  'awf6H': 'mul/02-counting-in-steps',
  'm0c1b': 'mul/03-multiplying-by-1-and-0',
  '00XOe': 'mul/04-doubling',
  'j6H3b': 'mul/05-multiplying-by-10',
  'u96CD': 'mul/06-multiplying-by-5',
  'if2sD': 'mul/07-multiplying-by-9',
  'fJUPp': 'mul/08-squares',
  'EdXaN': 'mul/09-breaking-one-number-apart',
  'cN84H': 'mul/10-two-digit-one-digit',
  'WiLng': 'mul/11-rounding-one-number',
  'Lywnb': 'mul/12-two-digit-two-digit',
  'VVJ6r': 'mul/13-near-tens',
  'gloJJ': 'mul/14-multiplying-by-11',
  'VMPDb': 'mul/15-large-small',
  '0I6k1': 'mul/16-both-numbers-large',
  'yUtqk': 'mul/17-multiple-numbers',
  'e4Yd9': 'mul/18-aggressive-rounding',
  'WTbzK': 'mul/19-squared-and-near-squared',
  'GNixc': 'mul/20-cross-multiplication',
  'CJiOB': 'mul/21-cross-multiplication-carry-control',
  '2pzV4': 'mul/22-numbers-ending-in-5',
  'GlLpb': 'mul/23-numbers-near-100',
  'UO895': 'mul/24-numbers-near-power-of-10',
  'Fi4Lh': 'mul/25-factoring-on-the-fly',
  '94O2i': 'mul/26-cancel-before-multiply',
  'wUMCe': 'mul/27-powers-of-two-and-five',
  'bR5uZ': 'mul/28-hybrid-strategies',
  'eMzZM': 'mul/29-mastery',

  // SQUARES
  'CjCAh': 'squ/01-intro',
  'H9uyJ': 'squ/02-squares-0-to-10',
  'G6icE': 'squ/03-squares-11-20',
  'ovD0w': 'squ/04-a-plus-b-squared',
  'aFvM3': 'squ/05-a-minus-b-squared',
  'Eo49Z': 'squ/06-numbers-ending-in-5',
  'Eo9Bm': 'squ/07-difference-of-squares',
  'DnrQD': 'squ/08-incremental-differences',
  'cALbY': 'squ/09-multiples-of-10',
  'Oy2vf': 'squ/10-master',
};
