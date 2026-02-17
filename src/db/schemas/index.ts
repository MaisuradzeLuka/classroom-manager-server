import { relations } from "drizzle-orm";
import {
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

const timeStamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
};

export const department = pgTable("department", {
  id: integer("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 50 }).notNull(),
  description: text("description"),
  ...timeStamps,
});

export const subject = pgTable("subject", {
  id: integer("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 50 }).notNull(),
  description: text("description"),
  departmentId: integer("department_id").references(() => department.id, {
    onDelete: "restrict",
  }),
  ...timeStamps,
});

export const departmentRelations = relations(department, ({ many }) => ({
  subjects: many(subject),
}));

export const subjectRelations = relations(subject, ({ one }) => ({
  department: one(department, {
    fields: [subject.departmentId],
    references: [department.id],
  }),
}));
