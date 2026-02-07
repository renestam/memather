ALTER TABLE "course_progress" RENAME TO "completed_lessons";--> statement-breakpoint
ALTER TABLE "attempts" RENAME TO "exercise_attempts";--> statement-breakpoint
ALTER TABLE "exercise_attempts" DROP CONSTRAINT "attempts_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "exercise_attempts" DROP CONSTRAINT "attempts_battle_id_battles_id_fk";
--> statement-breakpoint
ALTER TABLE "completed_lessons" DROP CONSTRAINT "course_progress_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "completed_lessons" ADD COLUMN "course" text;--> statement-breakpoint
ALTER TABLE "exercise_attempts" ADD CONSTRAINT "exercise_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exercise_attempts" ADD CONSTRAINT "exercise_attempts_battle_id_battles_id_fk" FOREIGN KEY ("battle_id") REFERENCES "public"."battles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "completed_lessons" ADD CONSTRAINT "completed_lessons_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;