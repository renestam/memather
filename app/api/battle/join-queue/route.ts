import { internal } from "@/convex/_generated/api";
import { registerLesson } from "@/services/lesson";
import { useMutation } from "convex/react";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        useMutation(internal.mutations.joinQueue, {
            userId: 'userId'
        });
        const lesson = await registerLesson(lessonId);
        return NextResponse.json({ ok: true, lesson });
    } 
    catch (e) {
        console.log('Error joining queue', e)
        return NextResponse.json(
            { message: 'An unexpected error joining queue.'},
            { status: 500 },
        );
    }
}
