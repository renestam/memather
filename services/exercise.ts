import { db } from '@/db/client';
import { exerciseAttempts } from '@/db/schema';
import { getUser } from '@/lib/getUser';
import { sanitizeExpression, evaluateExpression } from '@/utils/expression';
import { isCorrectAnswer } from '@/utils/correctAnswer';
import { getNumberFromString } from '@/utils/numberString';
import { InferSelectModel } from 'drizzle-orm';
import { NotSignedInError } from '@/core/errors';

type ExerciseAttempt = InferSelectModel<typeof exerciseAttempts>;

// register an exercise attempt
export async function registerAttempt(data: {
  mode: string
  battleId?: string | null
  expression: string
  answer: string
}): Promise<ExerciseAttempt> {
  const sanitizedExpression = sanitizeExpression(data.expression)
  const givenAnswer = getNumberFromString(data.answer)
  const correctAnswer = evaluateExpression(sanitizedExpression)
  const isCorrect = isCorrectAnswer(givenAnswer, correctAnswer);

  const user = await getUser();
  if (!user) throw new NotSignedInError();

  const [attempt] = await db
    .insert(exerciseAttempts)
    .values({
      userId: user.id,
      mode: data.mode,
      battleId: data.mode === 'battle' ? data.battleId : null,
      expression: sanitizedExpression,
      correctAnswer,
      givenAnswer,
      isCorrect,
    } as any)
    .returning();

  return attempt;
};
