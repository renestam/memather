import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db/client'
import { attempts } from '@/db/schema'
import { getUser } from '@/lib/getUser'
import { z } from 'zod'
import { exerciseModeValues } from '@/types'
import { evaluateNumberExpression, getNumberFromString, isValidNumberInput } from '@/utils/sanitizeExcerciseStrings'
import { isValidNumberExpression } from '@/utils/sanitizeExcerciseStrings';

const exerciseSchema = z.object({
  mode: z.enum(exerciseModeValues),
  battleId: z.string().optional().nullable(),
  expression: z.string().min(1).refine(isValidNumberExpression, {
    message: 'Invalid expression format.',
  }),
  answer: z.string().nonempty().refine(isValidNumberInput, {
    message: 'Invalid answer format.',
  }),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getUser()

    const body = await req.json()
    const parseResult = exerciseSchema.safeParse(body)
    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.issues },
        { status: 400 },
      )
    }
    const {
      mode,
      battleId,
      expression,
      answer,
    } = parseResult.data;

    const givenAnswer = getNumberFromString(answer);
    const correctAnswer = evaluateNumberExpression(expression);
    
    const isCorrect = givenAnswer === correctAnswer;

    const [exercise] = await db
      .insert(attempts)
      .values({
        userId: user.id,
        mode: mode,
        battleId: mode === 'battle' ? battleId : null,
        expression,
        correctAnswer,
        givenAnswer,
        isCorrect,
      })
      // Insert: adjust user identifier property if needed
      // If userId is not valid, try user.id or another property
      .returning();

    return NextResponse.json({ ok: true, exercise });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: 'Failed to create attempt' },
      { status: 500 },
    );
  }
}
