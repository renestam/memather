import { pgTable, text, uuid, timestamp, boolean, primaryKey } from 'drizzle-orm/pg-core';

/* USERS */
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  clerkId: text('clerk_id').notNull().unique(),
  username: text('username').unique().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/* BATTLES */
export const battles = pgTable('battles', {
  id: uuid('id').defaultRandom().primaryKey(),
  mode: text('mode').notNull(),
  player1Id: uuid('player1_id').notNull(),
  player2Id: uuid('player2_id').notNull(),
  player1Winner: boolean('player1_winner'), // NULL if tie
  finishedAt: timestamp('finished_at').defaultNow().notNull(),
});

/* COMPLETED LESSONS */
export const completedLessons = pgTable(
  'completed_lessons',
  {
    userId: uuid('user_id').notNull().references(() => users.id),
    lessonId: text('lesson_id').notNull(),
    course: text('course').notNull(),
    completedAt: timestamp('completed_at').defaultNow(),
  },
  (table) => [
    // lesson can be stored once per user
    primaryKey({ columns: [table.userId, table.lessonId] }), 
  ]
);

/* COMPLETED EXERCISES (practice + lessons + battles) */
export const exerciseAttempts = pgTable('exercise_attempts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),
  mode: text('mode').notNull(), // practice | battle | lesson
  createdAt: timestamp('created_at').defaultNow(),

  expression: text('expression').notNull(),
  correctAnswer: text('correct_answer').notNull(),
  givenAnswer: text('given_answer').notNull(),
  isCorrect: boolean('is_correct').notNull(),
});
