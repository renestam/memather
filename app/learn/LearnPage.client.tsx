'use client'

import Section from '@/components/Section'
import { LessonCategory, LessonMetaEntry } from '@/lessons/lessons'
import { useState } from 'react'

type Props = {
  lessonsByCategory: Record<LessonCategory, LessonMetaEntry[]>
}

const LearnPageClient = ({ lessonsByCategory }: Props) => {
  const [selectedCategory, setCategory] = useState<LessonCategory>('mul')

  const lessons = lessonsByCategory[selectedCategory]

  return (
    <Section>
        {/* <h1>Learning path</h1> */}

      {/* tabs */}
      <div className="flex gap-3 mb-7">
        {(Object.keys(lessonsByCategory) as LessonCategory[]).map((cat) => (
            <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            >
            {cat}
            </button>
        ))}
      </div>

      {/* lesson list */}
      <div className="grid grid-cols-1 gap-3">
        {lessons.map(({ id, meta }) => (
            <a key={id} href={`/learn/${id}`} className="bg-surface hover:bg-muted rounded-xl px-7 py-6">
                <h3>{meta.title}</h3>
                <p>{meta.description}</p>
            </a>
        ))}
      </div>
    </Section>
  )
}

export default LearnPageClient
