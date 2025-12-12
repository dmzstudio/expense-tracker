import { text, numeric, serial, pgSchema, index, timestamp } from "drizzle-orm/pg-core";

export const appSchema = pgSchema("app");

export const expenses = appSchema.table(
  "expenses",
  {
    id: serial('id').primaryKey(),
    userId: text("user_id").notNull(),
    title: text("title").notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    createdAt: timestamp('created_at').defaultNow(),
  },
  (table) => [
    index("user_id_idx").on(table.userId),
  ]
);
