CREATE SCHEMA "app";
--> statement-breakpoint
CREATE TABLE "app"."expenses" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"title" text NOT NULL,
	"amount" numeric(12, 2) NOT NULL
);
--> statement-breakpoint
CREATE INDEX "user_id_idx" ON "app"."expenses" USING btree ("user_id");