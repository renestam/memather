'use client'

import Section from '@/components/Section'
import { LessonCategory, LessonMetaEntry } from '@/lessons/lessons'
import { useState } from 'react'
import { Operator, operatorLabels } from '../practice/config'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  lessonsByCategory: Record<LessonCategory, LessonMetaEntry[]>
}

const LearnPageClient = ({ lessonsByCategory }: Props) => {
  const [selectedCategory, setCategory] = useState<LessonCategory>('add')

  const lessons = lessonsByCategory[selectedCategory]

  const selectedLessonId = 'as73w';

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

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={selectedCategory}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Section>
          <h1>Lesson paths</h1>

          {/* tabs */}
          <div className="flex gap-3 mb-7">
            {(Object.keys(lessonsByCategory) as LessonCategory[]).map((category) => (
                <button
                    key={category}
                    onClick={() => setCategory(category)}
                    className={cn(
                      'btn py-2',
                      selectedCategory == category ? 'btn-primary text-2xl!' : 'btn-secondary', 
                      category == 'squ' ? 'text-4xl' : 'text-5xl',
                      category != 'squ' && selectedCategory != category ? 'pb-4' : ''
                    )}
                >
                {getCategoryName(category, selectedCategory === category)}
                </button>
            ))}
          </div>

          {/* lesson list */}
          <div className="grid grid-cols-1 gap-3">
            {lessons.map(({ id, meta }) => (
                <a 
                  key={id} 
                  href={`/learn/${id}`} 
                  className={cn(
                    'rounded-xl px-7 py-6 border-2',
                    id == selectedLessonId 
                      ? 'border-primary bg-muted hover:bg-primary' 
                      : 'border-muted-3 bg-surface hover:bg-muted',
                  )}
                >
                    <h3 className={id == selectedLessonId ? 'text-onprimary' : 'text-onsurface'}>
                      {meta.title}
                    </h3>
                    <p className={id == selectedLessonId ? 'text-onprimary' : 'text-onsurface'}>
                      {meta.description}
                    </p>
                </a>
            ))}
          </div>
        </Section>
      </motion.div>
    </AnimatePresence>
  );
};

export default LearnPageClient;
