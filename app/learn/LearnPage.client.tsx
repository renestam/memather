'use client'

import Section from '@/components/Section'
import { LessonCategory, LessonMetaEntry } from '@/lessons/lessons'
import { useState } from 'react'
import { Operator, operatorLabels } from '../practice/config'
import { cn } from '@/utils/className'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

type Props = {
  lessonsByCategory: Record<LessonCategory, LessonMetaEntry[]>
}

const LearnPageClient = ({ lessonsByCategory }: Props) => {
  const router = useRouter();

  const [category, setCategory] = useState<LessonCategory>('add')

  const lessons = lessonsByCategory[category]

  const selectedLessonId = lessons[0].id;

  const getCategoryName = (cat: LessonCategory, fullName: boolean): string => {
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

  const openLesson = (id: string) => {
    router.push(`/learn/${id}`)
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={category}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Section>
          <h1>Lesson paths</h1>

          {/* tabs */}
          <div className="flex gap-3 mb-6">
            {(Object.keys(lessonsByCategory) as LessonCategory[]).map((cat) => (
                <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={cn(
                      'btn p-0 h-18',
                      category == cat ? 'btn-primary text-xl min-[25rem]:text-2xl px-5 w-[calc(50%-.3rem)]' : 'btn-secondary w-[calc(25%-.6rem)]', 
                      category != cat && cat == 'add' && 'text-[4rem] pb-3',
                      category != cat && cat == 'mul' && 'text-[3.45rem] pb-2',
                      category != cat && cat == 'squ' && 'text-[2.6rem] pb-1.5 pl-2',
                    )}
                >
                {getCategoryName(cat, category === cat)}
                </button>
            ))}
          </div>

          {/* lesson list */}
          <div className="grid grid-cols-1 md:grid-cols-2 justify-between gap-3">
            {lessons.map(({ id, meta }, idx) => (
                <button 
                  key={id} 
                  onClick={() => openLesson(id)} 
                  className={cn(
                    'card rounded-xl! text-start hover:*:*:text-onmuted px-7 py-6 border-2 flex-row justify-between items-center gap-10',
                    id == selectedLessonId ? 'card-primary' : 'card-surface hover:bg-primary hover:border-primary',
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
                </button>
            ))}
          </div>
          
        </Section>
      </motion.div>
    </AnimatePresence>
  );
};

export default LearnPageClient;
