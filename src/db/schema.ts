import {
  integer,
  pgTable,
  bigint,
  text,
  timestamp,
  uuid,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";
import { authUsers } from "drizzle-orm/supabase";

export const userCvRunTable = pgTable("user_cv_runs", {
  id: bigint("run_id", { mode: "number" })
    .primaryKey()
    .generatedAlwaysAsIdentity(),
  userId: uuid("user_id")
    .notNull()
    .references(() => authUsers.id, { onDelete: "cascade" }),
  login: text("login").notNull(),
  name: text("name"),
  bio: text("bio"),
  location: text("location"),
  company: text("company"),
  numRepos: integer("num_repos").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .$onUpdate(() => new Date())
    .defaultNow(),
  finished: boolean("finished").default(false),
});

export const userRepoTable = pgTable("user_repos", {
  repoRunId: bigint("run_repo_id", { mode: "number" })
    .primaryKey()
    .generatedAlwaysAsIdentity(),
  runId: bigint("run_id", { mode: "number" }).references(
    () => userCvRunTable.id,
    {
      onDelete: "cascade",
    },
  ),
  repoId: bigint("repo_id", { mode: "number" }).notNull(),
  isFork: boolean("is_fork").default(false).notNull(),
  readme: text("readme"),
  aiSummary: text("ai_summary"),
  repoStars: integer("repo_stars").notNull(),
  repoHtmlUrl: text("repo_html_url").notNull(),
  topics: jsonb("topics"),
  languages: jsonb("languages"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .$onUpdate(() => new Date())
    .defaultNow(),
});

export type InsertUserCvRun = typeof userCvRunTable.$inferInsert;
export type SelectUserCvRun = typeof userCvRunTable.$inferSelect;

export type InsertUserRepo = typeof userRepoTable.$inferInsert;
export type SelectUserRepo = typeof userRepoTable.$inferSelect;
