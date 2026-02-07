ALTER TABLE "completed_lessons" RENAME TO "lesson_attempts";--> statement-breakpoint
ALTER TABLE "lesson_attempts" DROP CONSTRAINT "completed_lessons_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "lesson_attempts" ADD COLUMN "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL;--> statement-breakpoint
ALTER TABLE "lesson_attempts" ADD CONSTRAINT "lesson_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;