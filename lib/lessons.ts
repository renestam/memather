import { allLessonPaths } from "@/lessons/lessons"
import { categories, CourseCategory, defaultCourse } from "@/types"

export async function getLessonMetasByCategory(
  category: CourseCategory
) {
  const lessons = getLessonPathsByCourse(category)

  return Promise.all(
    lessons.map(async ([id, path]) => {
      const { meta } = await import(`@/lessons/${path}.mdx`)

      return {
        id,
        meta,
      }
    })
  )
}

export const getCourseByPath = (path: string) => {
  if (!path) return defaultCourse;
  const course = path.split('/')[0];
  return categories.includes(course as CourseCategory) 
    ? (course as CourseCategory) 
    : null;
};


export const getLessonPathsByCourse = (course: CourseCategory) =>
  Object.entries(allLessonPaths).filter(([, path]) =>
    getCourseByPath(path) === course
  );

export const getLessonPathById = (id: string) => allLessonPaths[id];

export const getNextLessonIdById = (id: string) => {
  const path = getLessonPathById(id);
  if (!path) return null;

  const course = getCourseByPath(path);
  if (!course) return null;

  const lessons = getLessonPathsByCourse(course);
  const index = lessons.findIndex(([lessonId]) => lessonId === id);
  if (index === -1 || index + 1 >= lessons.length) return null;

  return lessons[index + 1][0];
};

