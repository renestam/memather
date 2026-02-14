'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { courseCategories, CourseCategory, LessonMetaEntry } from '@/types'
import { getCourseName } from '@/utils/courseName'
import { cn } from '@/utils/className'

import Section from '@/components/Section'
import Link from 'next/link'
import NotSignedInCard from '@/components/NotSignedInCard'

type Props = {
  lessonsByCourse: Record<CourseCategory, LessonMetaEntry[]>
  selectedCourse: CourseCategory
  selectedLessonIds: (string | null)[]
};

const LearnPageClient = ({ lessonsByCourse, selectedCourse, selectedLessonIds }: Props) => {
  const router = useRouter();

  const [course, setCourse] = useState<CourseCategory>(selectedCourse)

  const lessons = lessonsByCourse[course]
  const selectedLessonId = selectedLessonIds?.[courseCategories.indexOf(course)];
  const selectedLessonIndex = selectedLessonId 
    ? lessons.findIndex(lesson => lesson.id == selectedLessonId)
    : lessons.length;

  const onStartLesson = (id: string) => {
    router.push(`/lesson/${id}`)
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={course}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Section>
          <h1>Lesson paths</h1>
          
          <NotSignedInCard className="mb-6" />

          {/* tabs */}
          <div className="flex gap-3 mb-6">
            {(Object.keys(lessonsByCourse) as CourseCategory[]).map((cat) => (
                <button
                    key={cat}
                    onClick={() => setCourse(cat)}
                    className={cn(
                      'btn p-0 h-18',
                      course == cat ? 'btn-primary text-xl min-[25rem]:text-2xl px-5 w-[calc(50%-.3rem)]' : 'btn-secondary w-[calc(25%-.6rem)]', 
                      course != cat && cat == 'add' && 'text-[4rem] font-normal pb-3',
                      course != cat && cat == 'mul' && 'text-[3.45rem] font-medium pb-2',
                      course != cat && cat == 'squ' && 'text-[2.6rem] font-medium pb-1.5 pl-2',
                    )}
                >
                {getCourseName(cat, course === cat)}
                </button>
            ))}
          </div>

          {/* lesson list */}
          <div className="grid grid-cols-1 md:grid-cols-2 justify-between gap-3">
            {lessons.map(({ id, meta }, idx) => (
                <button 
                  key={id} 
                  disabled={idx > selectedLessonIndex}
                  onClick={() => onStartLesson(id)} 
                  className={cn(
                    'card rounded-xl! text-start hover:*:*:text-onmuted px-7 py-6 border-2 disabled:cursor-default',
                    'flex-row justify-between items-center gap-10',
                    'disabled:hover:bg-surface disabled:hover:border-muted-3 disabled:hover:*:*:text-onsurface',
                    id == selectedLessonId 
                      ? 'card-primary' 
                      : idx < selectedLessonIndex
                        ? 'card-muted bg-muted-3 border-muted-2 *:*:text-onmuted hover:bg-primary hover:border-primary'
                        : 'card-surface hover:bg-primary hover:border-primary',
                  )}
                >
                  <div>
                    <h3 className={cn(
                      'pb-2',
                      id == selectedLessonId ? 'text-onprimary' : 'text-onsurface',
                    )}>
                      {`${idx + 1}. ${meta.title}`}
                    </h3>
                    <p 
                      className={id == selectedLessonId ? 'text-onprimary' : 'text-onsurface'}
                    >
                      {meta.description}
                    </p>
                  </div>

                  {selectedLessonId == id && <div className="text-3xl">👈</div>}
                  {idx < selectedLessonIndex && <div className="text-xl">✅</div>}
                </button>
            ))}
          </div>
          
        </Section>
      </motion.div>
    </AnimatePresence>
  );
};

export default LearnPageClient;
