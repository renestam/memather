import { getLastLessonPerCourse, registerLesson } from '@/services/lesson';
import { NotSignedInError } from '@/core/errors';
import { NextRequest, NextResponse } from 'next/server';
import { notSignedInResponse, unexpectedResponse } from '../responses';

// get the last completed lessons for each course
export async function GET() {
    try {
        const lastLessons = await getLastLessonPerCourse();
        return NextResponse.json({ ok: true, lastLessons });
    } 
    catch (e) {
        if (e instanceof NotSignedInError) return notSignedInResponse;

        console.error('Error fetching the next lesson.', e);
        return unexpectedResponse;
    }
};

// register a completed lesson
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const lessonId = body.lessonId;
        if (!lessonId) {
            return NextResponse.json(
                { message: `'lessonId' is required.`},
                { status: 400 },
            );
        }
        const lesson = await registerLesson(lessonId);
        return NextResponse.json({ ok: true, lesson });
    } 
    catch (e) {
        if (e instanceof NotSignedInError) return notSignedInResponse;

        console.error('Error registering complete lesson.', e)
        return unexpectedResponse;
    }
}
