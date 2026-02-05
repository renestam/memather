import { pgTable, text, uuid, timestamp, boolean, integer } from 'drizzle-orm/pg-core';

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

/* ATTEMPTS (practice + battle) */
export const attempts = pgTable('attempts', {
  id: uuid('id').defaultRandom().primaryKey(),

  userId: uuid('user_id').notNull().references(() => users.id),
  problemId: uuid('problem_id').notNull(),

  mode: text('mode').notNull(), // practice | battle
  battleId: uuid('battle_id').references(() => battles.id), // NULL if practice

  expression: text('expression').notNull(),
  correctAnswer: text('correct_answer').notNull(),
  givenAnswer: integer('given_answer').notNull(),
  isCorrect: boolean('is_correct').notNull(),
  timeMs: integer('time_ms').notNull(),

  createdAt: timestamp('created_at').defaultNow(),
});

// USER COURSE PROGRESS
export const courseProgress = pgTable('course_progress', {
  userId: uuid('user_id').notNull().references(() => users.id),
  stepId: text('step_id').notNull(),
  completedAt: timestamp('completed_at').defaultNow(),
});
