ALTER TABLE "exercise_attempts" DROP CONSTRAINT "exercise_attempts_battle_id_battles_id_fk";
--> statement-breakpoint
ALTER TABLE "completed_lessons" ALTER COLUMN "course" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "battles" ADD COLUMN "mode" text NOT NULL;--> statement-breakpoint
ALTER TABLE "battles" DROP COLUMN "category_id";--> statement-breakpoint
ALTER TABLE "battles" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "exercise_attempts" DROP COLUMN "battle_id";