import { db } from "@/db/client";
import { completedLessons } from "@/db/schema";
import { getUser } from "@/lib/getUser";
import { getLessonPathById, getCourseByPath } from "@/lib/lessons";
import { and, desc, eq } from "drizzle-orm";

export async function getLastLesson(course?: string) {
	const user = await getUser();

	const where = course 
		? and(eq(completedLessons.userId, user.id), eq(completedLessons.course, course))
		: eq(completedLessons.userId, user.id);

	const [id] = await db
		.select()
		.from(completedLessons)
		.where(where)
		.orderBy(desc(completedLessons.completedAt))
		.limit(1);

	return id ?? null;
};

export async function registerLesson(lessonId: string) {
  const user = await getUser();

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

