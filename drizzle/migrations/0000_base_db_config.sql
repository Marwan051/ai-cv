CREATE TABLE "user_cv_runs" (
	"run_id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_cv_runs_run_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"user_id" uuid NOT NULL,
	"login" text NOT NULL,
	"name" text,
	"bio" text,
	"location" text,
	"company" text,
	"num_repos" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"finished" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "user_repos" (
	"run_repo_id" bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_repos_run_repo_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1),
	"run_id" bigint,
	"repo_id" bigint NOT NULL,
	"is_fork" boolean DEFAULT false NOT NULL,
	"readme" text,
	"ai_summary" text,
	"repo_stars" integer NOT NULL,
	"repo_html_url" text NOT NULL,
	"topics" jsonb,
	"languages" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_cv_runs" ADD CONSTRAINT "user_cv_runs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_repos" ADD CONSTRAINT "user_repos_run_id_user_cv_runs_run_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."user_cv_runs"("run_id") ON DELETE cascade ON UPDATE no action;