'use client'

import Section from '@/components/Section'
import { useState } from 'react'
import { Operator, operatorLabels } from '../practice/config'
import { cn } from '@/utils/className'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { CourseCategory, LessonMetaEntry } from '@/types'

type Props = {
  lessonsByCourse: Record<CourseCategory, LessonMetaEntry[]>
  selectedCourse: CourseCategory
  selectedLessonId: string | null
};

const LearnPageClient = ({ lessonsByCourse, selectedCourse, selectedLessonId }: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [course, setCourse] = useState<CourseCategory>(selectedCourse)
  const onSetCourse = (course: CourseCategory) => {
    setCourse(course);

    const params = new URLSearchParams(searchParams.toString());
    params.set('course', course);

    router.replace(`?${params.toString()}`); // updates URL without full reload
  }

  const lessons = lessonsByCourse[course]
  const selectedLessonIndex = selectedLessonId 
    ? lessons.findIndex(lesson => lesson.id == selectedLessonId)
    : 0;

  const getCourseName = (cat: CourseCategory, fullName: boolean): string => {
    switch (cat) {
      case 'add':
        return fullName ? 'Addition' : operatorLabels[Operator.ADD];
      case 'mul':
        return fullName ? 'Multiplication' : operatorLabels[Operator.MUL];
      case 'squ':
        return fullName ? 'Squares' : operatorLabels[Operator.SQU];
      default: 
        return 'Unknown';
    }
  }

  const startLesson = (id: string) => {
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

          {/* tabs */}
          <div className="flex gap-3 mb-6">
            {(Object.keys(lessonsByCourse) as CourseCategory[]).map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSetCourse(cat)}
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
                  onClick={() => startLesson(id)} 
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
