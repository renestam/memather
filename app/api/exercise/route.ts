import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db/client'
import { attempts } from '@/db/schema'
import { getUser } from '@/lib/getUser'
import { z } from 'zod'
import { exerciseModeValues } from '@/types'
import { evaluateExpression, sanitizeExpression } from '@/utils/expression'
import { isValidExpression } from '@/utils/expression';
import { isValidNumberString, getNumberFromString } from '@/utils/numberString'

const attemptSchema = z.object({
  mode: z.enum(exerciseModeValues),
  battleId: z.string().optional().nullable(),
  expression: z.string().min(1).refine(isValidExpression, {
    message: 'Invalid expression format.',
  }),
  answer: z.string().nonempty().refine(isValidNumberString, {
    message: 'Invalid answer format.',
  }),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parseResult = attemptSchema.safeParse(body)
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
    
    const sanitizedExpression = sanitizeExpression(expression);
    const givenAnswer = getNumberFromString(answer);
    const correctAnswer = evaluateExpression(sanitizedExpression);
    const answerDifference = Math.abs((correctAnswer ?? 0) - (givenAnswer ?? 0));
    const isCorrect = givenAnswer === correctAnswer || answerDifference < 0.001;

    const user = await getUser();
    const [attempt] = await db
      .insert(attempts)
      .values({
        userId: user.id,
        mode: mode,
        battleId: mode === 'battle' ? battleId : null,
        expression: sanitizedExpression,
        correctAnswer,
        givenAnswer,
        isCorrect,
      } as any)
      .returning();

    return NextResponse.json({ ok: true, attempt: attempt });
  } 
  catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: 'Failed to create attempt.' },
      { status: 500 },
    );
  }
}
