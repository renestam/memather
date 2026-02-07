ALTER TABLE "completedLessons" RENAME TO "completed_lessons";--> statement-breakpoint
ALTER TABLE "completed_lessons" DROP CONSTRAINT "completedLessons_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "completed_lessons" DROP CONSTRAINT "completedLessons_user_id_lesson_id_pk";--> statement-breakpoint
ALTER TABLE "completed_lessons" ADD CONSTRAINT "completed_lessons_user_id_lesson_id_pk" PRIMARY KEY("user_id","lesson_id");--> statement-breakpoint
ALTER TABLE "completed_lessons" ADD CONSTRAINT "completed_lessons_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;