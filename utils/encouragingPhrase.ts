export const ENCOURAGING_PHRASES = [
  'Nice!',
  'Excellent!',
  'Great job!',
  'Outstanding!',
  'Perfect!',
  'Awesome!',
  'Fantastic!',
] as const

export const getEncouragingPhrase = () =>
  ENCOURAGING_PHRASES[Math.floor(Math.random() * ENCOURAGING_PHRASES.length)]
