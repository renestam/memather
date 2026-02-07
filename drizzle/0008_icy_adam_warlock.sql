ALTER TABLE "lesson_attempts" RENAME TO "completedLessons";--> statement-breakpoint
ALTER TABLE "completedLessons" DROP CONSTRAINT "lesson_attempts_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "completedLessons" ADD CONSTRAINT "completedLessons_user_id_lesson_id_pk" PRIMARY KEY("user_id","lesson_id");--> statement-breakpoint
ALTER TABLE "completedLessons" ADD CONSTRAINT "completedLessons_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "completedLessons" DROP COLUMN "id";