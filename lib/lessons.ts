import { allLessonPaths } from "@/lessons/config"
import { courseCategories, CourseCategory, defaultCourse } from "@/core/types"

export const getLessonByPath = async (path: string | null) => {
  if (path) {
    try {
      const { default: Content, meta } = await import(
        `@/lessons/${path}.mdx`
      );
      console.log(meta.title);
      return { Content, meta };
    } catch {}
  }
  return { Content: null, meta: null };
}

export const getLessonMetasByCourse = async (course: CourseCategory | null) => {
  const lessons = getLessonPathsByCourse(course);

  return Promise.all(
    lessons.map(async ([id, path]) => {
      const { meta } = await import(`@/lessons/${path}.mdx`);
      return { id, meta };
    })
  )
}

export const getCourseByPath = (path: string | null) => {
  if (!path) return defaultCourse;
  const course = path.split('/')[0];
  return courseCategories.includes(course as CourseCategory) 
    ? (course as CourseCategory) 
    : null;
};

export const getLessonPathsByCourse = (course: CourseCategory | null) => {
  if (!course) return [];
  return Object.entries(allLessonPaths).filter(([, path]) =>
    getCourseByPath(path) === course
  );
}

export const getFirstLessonIdByCourse = (course: CourseCategory | null) => {
  if (!course) return null;
  const entry = Object.entries(allLessonPaths).find(
    ([, path]) => getCourseByPath(path) === course
  );
  return entry ? entry[0] : null;
};

export const getLessonPathById = (id: string | null) => {
  if (!id) return null;
  const path = allLessonPaths[id];
  return path ?? null;
} 

export const getNextLessonIdById = (id: string | null) => {
  if (!id) return null;

  const path = getLessonPathById(id);
  if (!path) return null;

  const course = getCourseByPath(path);
  if (!course) return null;

  const lessons = getLessonPathsByCourse(course);
  const index = lessons.findIndex(([lessonId]) => lessonId === id);
  if (index === -1 || index + 1 >= lessons.length) return null;

  return lessons[index + 1][0];
};
