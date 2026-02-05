import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db/client'
import { attempts } from '@/db/schema'
import { getUser } from '@/lib/getUser'

export async function POST(req: NextRequest) {
  try {
    const user = await getUser()

    const body = await req.json()

    const {
      problemId,
      mode,            // 'practice' | 'battle'
      battleId,        // optional
      expression,
      correctAnswer,
      givenAnswer,
      timeMs,
    } = body

    // Basic validation (keep it minimal)
    if (!problemId || !mode || !expression || !correctAnswer) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const isCorrect = Number(givenAnswer) === Number(correctAnswer)

    const [attempt] = await db
      .insert(attempts)
      .values({
        userId: user.id,
        problemId,
        mode,
        battleId: mode === 'battle' ? battleId : null,
        expression,
        correctAnswer,
        givenAnswer,
        isCorrect,
        timeMs,
      })
      .returning()

    return NextResponse.json({ ok: true, attempt })
  } catch (err: any) {
    console.error(err)
    return NextResponse.json(
      { error: 'Failed to create attempt' },
      { status: 500 }
    )
  }
}
