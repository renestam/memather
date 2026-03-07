export const ENCOURAGING_PHRASES = [
  'Nice!😁',
  'Excellent!🤩',
  'Great job!👍',
  'Outstanding!👌',
  'Perfect!🔥',
  'Awesome!😊',
  'Fantastic!🥳',
] as const;

export const getEncouragingPhrase = () =>
  ENCOURAGING_PHRASES[Math.floor(Math.random() * ENCOURAGING_PHRASES.length)];

export const DEFEAT_PHRASES = [
  'Defeat!😢',
  'Vanquished!😑',
  'Game over!😵',
  'You lose!😁',
  'Almost...😓',
  'You suck!😭',
] as const;

export const getDefeatPhrase = () =>
  DEFEAT_PHRASES[Math.floor(Math.random() * DEFEAT_PHRASES.length)];
