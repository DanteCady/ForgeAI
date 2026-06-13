import { type Kysely, sql } from "kysely";

/**
 * ForgeAI domain migration — user_profile bridges Better Auth identity to career data.
 * Run after Better Auth migrations: pnpm auth:migrate && pnpm db:migrate
 */
export async function up(db: Kysely<unknown>): Promise<void> {
  await db.schema
    .createTable("user_profile")
    .addColumn("id", "varchar(36)", (col) =>
      col.primaryKey().defaultTo(sql`(UUID())`)
    )
    .addColumn("user_id", "varchar(36)", (col) => col.notNull().unique())
    .addColumn("current_role", "varchar(255)")
    .addColumn("target_role", "varchar(255)")
    .addColumn("salary_goal", "integer")
    .addColumn("weekly_hours", "integer")
    .addColumn("learning_style", "varchar(64)")
    .addColumn("current_skill_level", "varchar(64)")
    .addColumn("proof_profile_visibility", "varchar(32)", (col) =>
      col.notNull().defaultTo("private")
    )
    .addColumn("created_at", "datetime", (col) =>
      col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
    )
    .addColumn("updated_at", "datetime", (col) =>
      col.notNull().defaultTo(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`)
    )
    .execute();

  // FK to Better Auth user table (created by npx auth migrate)
  await db.schema
    .alterTable("user_profile")
    .addForeignKeyConstraint(
      "user_profile_user_id_fk",
      ["user_id"],
      "user",
      ["id"],
      (cb) => cb.onDelete("cascade")
    )
    .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await db.schema.dropTable("user_profile").execute();
}
