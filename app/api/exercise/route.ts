import { createAttempt } from '@/services/exercise'
import { exerciseModeValues } from '@/types';
import { isValidExpression } from '@/utils/expression';
import { isValidNumberString } from '@/utils/numberString';
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod';

const registerExerciseAttemptSchema = z.object({
  mode: z.enum(exerciseModeValues),
  battleId: z.string().optional().nullable(),
  expression: z.string().min(1).refine(isValidExpression, {
    message: 'Invalid expression format.',
  }),
  answer: z.string().nonempty().refine(isValidNumberString, {
    message: 'Invalid answer format.',
  }),
});

// register an exercise attempt
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parseResult = registerExerciseAttemptSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parseResult.error.issues },
        { status: 400 }
      );
    }

    const attempt = await createAttempt(parseResult.data);

    return NextResponse.json({ ok: true, attempt });
  } 
  catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: 'Failed to create exercise attempt.' },
      { status: 500 }
    );
  }
}
