export interface Problem {
  expression: string;
  answer: number;
  hint?: string;
}

export const exerciseModeValues = ['practice', 'leson', 'battle'] as const;
export type ExerciseMode = typeof exerciseModeValues[number];
