import type { Metadata } from "next";
import { getFirstLessonIdByCourse, getLessonMetasByCourse, getNextLessonIdById } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Learn Mental Math",
  description: "Learn mental math step by step with guided lessons, techniques, and interactive exercises across addition, subtraction, multiplication, and division.",
  alternates: {
    canonical: "/learn",
  },
};
import { CompletedLessonSelectModel, courseCategories, CourseCategory, defaultCourse, LessonMetaEntry } from "@/core/types";
import { getLastLessonPerCourse } from "@/services/lesson";

import LearnPageClient from "./LearnPage.client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

type Props = {
  searchParams: { course?: string }
};

const LearnPage = async ({ searchParams }: Props) => {
  // SELECTED COURSE
  searchParams = await searchParams;
  const courseParam = searchParams.course && courseCategories.includes(searchParams.course as CourseCategory)
      ? (searchParams.course as CourseCategory)
      : null;

  let selectedCourse: CourseCategory = courseParam ?? defaultCourse;

  // SELECTED LESSONS
  let lastLessons: Record<CourseCategory, CompletedLessonSelectModel | null> = {} as Record<CourseCategory, CompletedLessonSelectModel | null>; // the last completed lessons in each course
  let nextLessonIds: (string | null )[] = []; // the lesson the user should do next in each course

  try {
    lastLessons = await getLastLessonPerCourse();
  } catch {}

  nextLessonIds = courseCategories.map(course => 
    lastLessons[course]
      ? getNextLessonIdById(lastLessons[course]?.lessonId) // next lesson in course
      : getFirstLessonIdByCourse(course) // first lesson in default course
  );

  // LIST OF ALL LESSONS
  const lessonsByCourse = Object.fromEntries(
    await Promise.all(
      courseCategories.map(async (category) => [
        category,
        await getLessonMetasByCourse(category),
      ])
    )
  ) as Record<CourseCategory, LessonMetaEntry[]>;

  // PAGE CONTENT
  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <div className="hidden">Learn mental math with MeMather! Learn new concepts step by step with tons of lessons, learning theory and practicing real problems.</div>
      <Navbar />
      <LearnPageClient 
        lessonsByCourse={lessonsByCourse} 
        selectedCourse={selectedCourse} 
        selectedLessonIds={nextLessonIds}
      />
      <Footer />
    </div>
  );
};

export default LearnPage;
