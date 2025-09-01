import { serial, text, pgTable, timestamp, boolean, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Define RSVP status enum
export const rsvpStatusEnum = pgEnum('rsvp_status', ['pending', 'attending', 'not_attending']);

// Couples table
export const couplesTable = pgTable('couples', {
  id: serial('id').primaryKey(),
  bride_name: text('bride_name').notNull(),
  groom_name: text('groom_name').notNull(),
  wedding_date: timestamp('wedding_date').notNull(),
  gift_registry_url: text('gift_registry_url'), // Nullable by default
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Events table
export const eventsTable = pgTable('events', {
  id: serial('id').primaryKey(),
  couple_id: integer('couple_id').notNull().references(() => couplesTable.id),
  name: text('name').notNull(),
  description: text('description'), // Nullable by default
  event_date: timestamp('event_date').notNull(),
  location: text('location').notNull(),
  dress_code: text('dress_code'), // Nullable by default
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Guests table
export const guestsTable = pgTable('guests', {
  id: serial('id').primaryKey(),
  couple_id: integer('couple_id').notNull().references(() => couplesTable.id),
  first_name: text('first_name').notNull(),
  last_name: text('last_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'), // Nullable by default
  plus_one_allowed: boolean('plus_one_allowed').notNull().default(false),
  invitation_sent: boolean('invitation_sent').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// RSVPs table
export const rsvpsTable = pgTable('rsvps', {
  id: serial('id').primaryKey(),
  guest_id: integer('guest_id').notNull().references(() => guestsTable.id),
  event_id: integer('event_id').notNull().references(() => eventsTable.id),
  status: rsvpStatusEnum('status').notNull().default('pending'),
  plus_one_attending: boolean('plus_one_attending').notNull().default(false),
  plus_one_name: text('plus_one_name'), // Nullable by default
  dietary_restrictions: text('dietary_restrictions'), // Nullable by default
  message: text('message'), // Nullable by default
  song_request: text('song_request'), // Nullable by default
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Define relations
export const couplesRelations = relations(couplesTable, ({ many }) => ({
  events: many(eventsTable),
  guests: many(guestsTable),
}));

export const eventsRelations = relations(eventsTable, ({ one, many }) => ({
  couple: one(couplesTable, {
    fields: [eventsTable.couple_id],
    references: [couplesTable.id],
  }),
  rsvps: many(rsvpsTable),
}));

export const guestsRelations = relations(guestsTable, ({ one, many }) => ({
  couple: one(couplesTable, {
    fields: [guestsTable.couple_id],
    references: [couplesTable.id],
  }),
  rsvps: many(rsvpsTable),
}));

export const rsvpsRelations = relations(rsvpsTable, ({ one }) => ({
  guest: one(guestsTable, {
    fields: [rsvpsTable.guest_id],
    references: [guestsTable.id],
  }),
  event: one(eventsTable, {
    fields: [rsvpsTable.event_id],
    references: [eventsTable.id],
  }),
}));

// TypeScript types for the table schemas
export type Couple = typeof couplesTable.$inferSelect;
export type NewCouple = typeof couplesTable.$inferInsert;

export type Event = typeof eventsTable.$inferSelect;
export type NewEvent = typeof eventsTable.$inferInsert;

export type Guest = typeof guestsTable.$inferSelect;
export type NewGuest = typeof guestsTable.$inferInsert;

export type RSVP = typeof rsvpsTable.$inferSelect;
export type NewRSVP = typeof rsvpsTable.$inferInsert;

// Export all tables and relations for proper query building
export const tables = { 
  couples: couplesTable,
  events: eventsTable,
  guests: guestsTable,
  rsvps: rsvpsTable
};

export const tableRelations = {
  couplesRelations,
  eventsRelations,
  guestsRelations,
  rsvpsRelations
};