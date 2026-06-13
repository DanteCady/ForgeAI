import type { ColumnType, Generated } from "kysely";

/** Career/profile fields — NOT stored on Better Auth user table. */
export interface UserProfileTable {
  id: Generated<string>;
  user_id: string;
  current_role: string | null;
  target_role: string | null;
  salary_goal: number | null;
  weekly_hours: number | null;
  learning_style: string | null;
  current_skill_level: string | null;
  proof_profile_visibility: Generated<string>;
  created_at: ColumnType<Date, string | undefined, never>;
  updated_at: ColumnType<Date, string | undefined, never>;
}
