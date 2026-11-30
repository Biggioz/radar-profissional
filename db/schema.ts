import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const radarState = sqliteTable('radar_state', {
  owner: text('owner').primaryKey(),
  revision: integer('revision').notNull().default(0),
  payload: text('payload').notNull(),
  updatedAt: text('updated_at').notNull(),
});
