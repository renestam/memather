import Navbar from "@/components/Navbar";
import { getLessonMetasByCategory, getNextLessonIdById } from "@/lib/lessons";
import LearnPageClient from "./LearnPage.client";
import Footer from "@/components/Footer";
import { categories, CourseCategory, defaultCourse, LessonMetaEntry } from "@/types";
import { getLastLesson } from "@/services/lesson";

type Props = {
  searchParams: {
    course?: string;
  };
};

const LearnPage = async ({ searchParams }: Props) => {
  searchParams = await searchParams;
  
  const courseParam = searchParams.course && categories.includes(searchParams.course as CourseCategory)
      ? (searchParams.course as CourseCategory)
      : null;

  let selectedCourse: CourseCategory = courseParam ?? defaultCourse;

  let lastLesson;

  if (!courseParam) {
    try {
      lastLesson = await getLastLesson(); // get the last lesson in any course
      const course = lastLesson?.course;
      if (categories.includes(course as CourseCategory)) {
        selectedCourse = course as CourseCategory;
      }
    } catch (e) {}
  }

  const lessonsByCourse = Object.fromEntries(
    await Promise.all(
      categories.map(async (category) => [
        category,
        await getLessonMetasByCategory(category),
      ])
    )
  ) as Record<CourseCategory, LessonMetaEntry[]>;
  
  let nextLessonId: string | null;
  try {
    // if courseParam exists, lastLesson has not yet been fetched
    if (courseParam) {
      lastLesson = await getLastLesson(selectedCourse);
    }

    const firstLessonId = lessonsByCourse[selectedCourse][0].id;
    nextLessonId = lastLesson 
      ? getNextLessonIdById(lastLesson.lessonId) ?? firstLessonId 
      : firstLessonId;
  } 
  catch (e) {
    console.log(`Error fetching next lesson's ID: ${e}`);
    nextLessonId = null;
  }

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <div className="hidden">Learn mental math with MeMather! Learn new concepts step by step with tons of lessons, learning theory and practicing real problems.</div>
      <Navbar />
      <LearnPageClient 
        lessonsByCourse={lessonsByCourse} 
        selectedCourse={selectedCourse} 
        selectedLessonId={nextLessonId}
      />
      <Footer />
    </div>
  );
};

export default LearnPage;
