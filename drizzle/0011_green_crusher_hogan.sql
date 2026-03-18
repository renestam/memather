ALTER TABLE "battles" ALTER COLUMN "finished_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "battles" ADD COLUMN "player1_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "battles" ADD COLUMN "player2_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "battles" ADD COLUMN "player1_winner" boolean;--> statement-breakpoint
ALTER TABLE "battles" DROP COLUMN "winner_user_id";