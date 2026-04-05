import { db } from "@/db/client";
import { completedLessons } from "@/db/schema";
import { getUser } from "@/lib/getUser";
import { getLessonPathById, getCourseByPath } from "@/lib/lessons";
import { courseCategories, CompletedLessonSelectModel, CourseCategory } from "@/core/types";
import { NotSignedInError } from "@/core/errors";
import { and, desc, eq, inArray } from "drizzle-orm";

export async function getLastLessonOverall(): Promise<CompletedLessonSelectModel | null> {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  const [lesson] = await db
    .select()
    .from(completedLessons)
    .where(eq(completedLessons.userId, user.id))
    .orderBy(desc(completedLessons.completedAt))
    .limit(1);

  return lesson ?? null;
}

// fetch the last completed lesson from each course
export async function getLastLessonPerCourse(): Promise<
  Record<CourseCategory, CompletedLessonSelectModel | null>
> {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  const lessons = await db
    .selectDistinctOn([completedLessons.course])
    .from(completedLessons)
    .where(
      and(
        eq(completedLessons.userId, user.id),
        inArray(completedLessons.course, courseCategories)
      )
    )
    .orderBy(
      completedLessons.course,
      desc(completedLessons.completedAt)
    );

  // make object with all categories null
  const result = Object.fromEntries(
    courseCategories.map(category => [category, null])
  ) as Record<CourseCategory, CompletedLessonSelectModel | null>;

  // fill with actual lessons
  for (const lesson of lessons) {
    result[lesson.course as CourseCategory] = lesson;
  }

  return result;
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
};
