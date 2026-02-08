import { db } from "@/db/client";
import { completedLessons } from "@/db/schema";
import { getUser } from "@/lib/getUser";
import { getLessonPathById, getCourseByPath } from "@/lib/lessons";
import { CompletedLessonSelectModel } from "@/types";
import { NotSignedInError } from "@/types/errors";
import { and, desc, eq } from "drizzle-orm";

export async function getLastLesson(course?: string): Promise<CompletedLessonSelectModel | null> {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  const where = course
    ? and(
        eq(completedLessons.userId, user.id),
        eq(completedLessons.course, course)
      )
    : eq(completedLessons.userId, user.id);

  const [lesson] = await db
    .select()
    .from(completedLessons)
    .where(where)
    .orderBy(desc(completedLessons.completedAt))
    .limit(1);

  return lesson ?? null;
}

export async function registerLesson(lessonId: string): Promise<CompletedLessonSelectModel> {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  const lessonPath = getLessonPathById(lessonId);
  if (!lessonPath) {
    throw new Error(`'lessonId' is invalid.`);
  }

  const lessonCourse = getCourseByPath(lessonPath);

  const [lesson] = await db
    .insert(completedLessons)
    .values({ course: lessonCourse, userId: user.id, lessonId } as any)
    .onConflictDoNothing()
    .returning();

  return lesson;
}
