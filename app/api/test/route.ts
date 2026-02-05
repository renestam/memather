import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db/client'
import { users } from '@/db/schema'
import { randomUUID } from 'crypto'

export async function POST(req: NextRequest) {
  try {
    // Generate a random Clerk-like ID for testing
    const clerkId = `test_${randomUUID().slice(0, 8)}`
    const username = `user_${Math.floor(Math.random() * 1000)}`

    const inserted = await db.insert(users).values({
      clerkId,
      username,
    }).returning() // optional, returns the inserted row

    return NextResponse.json({ ok: true, user: inserted[0] })
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ ok: false, error: 'An error occurred while creating user.' })
  }
}
