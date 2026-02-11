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
  categoryId: uuid('category_id').notNull(),
  winnerUserId: uuid('winner_user_id'), // NULL if tie
  startedAt: timestamp('created_at').defaultNow(),
  finishedAt: timestamp('finished_at').notNull(),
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
    primaryKey({ columns: [table.userId, table.lessonId] }),
  ]
);

/* COMPLETED EXERCISES (practice + lessons + battles) */
export const exerciseAttempts = pgTable('exercise_attempts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id),

  createdAt: timestamp('created_at').defaultNow(),

  mode: text('mode').notNull(), // practice | battle | lesson
  battleId: uuid('battle_id').references(() => battles.id), // null if practice

  expression: text('expression').notNull(),
  correctAnswer: text('correct_answer').notNull(),
  givenAnswer: text('given_answer').notNull(),
  isCorrect: boolean('is_correct').notNull(),
});
