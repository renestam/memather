export interface Problem {
  expression: string;
  hint?: string;
}

export const exerciseModeValues = ['practice', 'lesson', 'battle'] as const;
export type ExerciseMode = typeof exerciseModeValues[number];
