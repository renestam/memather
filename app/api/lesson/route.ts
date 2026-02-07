import { getLastLesson, registerLesson } from '@/services/lesson';
import { NextRequest, NextResponse } from 'next/server';

// get the lesson after the last completed one
export async function GET(req: NextRequest) {
    try {
        const course = req.nextUrl.searchParams.get('course');
        const nextLesson = await (course ? getLastLesson(course) : getLastLesson());
        return NextResponse.json({ ok: true, nextLesson });
    } 
    catch (e) {
        console.log('Error fetching the next lesson.', e);
        return NextResponse.json(
            { message: 'An unexpected error occurred while fetching lesson.'},
            { status: 500 },
        );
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
        console.log('Error registering complete lesson.', e)
        return NextResponse.json(
            { message: 'An unexpected error occurred while registering lesson.'},
            { status: 500 },
        );
    }
}
