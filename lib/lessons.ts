import { getLessonsByCategory, LessonCategory } from "@/lessons/lessons"

export async function getLessonMetasByCategory(
  category: LessonCategory
) {
  const lessons = getLessonsByCategory(category)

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
