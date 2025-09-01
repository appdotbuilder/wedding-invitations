import { z } from 'zod';

// Couple schema
export const coupleSchema = z.object({
  id: z.number(),
  bride_name: z.string(),
  groom_name: z.string(),
  wedding_date: z.coerce.date(),
  gift_registry_url: z.string().nullable(),
  created_at: z.coerce.date()
});

export type Couple = z.infer<typeof coupleSchema>;

// Event schema
export const eventSchema = z.object({
  id: z.number(),
  couple_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  event_date: z.coerce.date(),
  location: z.string(),
  dress_code: z.string().nullable(),
  created_at: z.coerce.date()
});

export type Event = z.infer<typeof eventSchema>;

// Guest schema
export const guestSchema = z.object({
  id: z.number(),
  couple_id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string().email(),
  phone: z.string().nullable(),
  plus_one_allowed: z.boolean(),
  invitation_sent: z.boolean(),
  created_at: z.coerce.date()
});

export type Guest = z.infer<typeof guestSchema>;

// RSVP schema
export const rsvpSchema = z.object({
  id: z.number(),
  guest_id: z.number(),
  event_id: z.number(),
  status: z.enum(['pending', 'attending', 'not_attending']),
  plus_one_attending: z.boolean(),
  plus_one_name: z.string().nullable(),
  dietary_restrictions: z.string().nullable(),
  message: z.string().nullable(),
  song_request: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type RSVP = z.infer<typeof rsvpSchema>;

// Input schemas for creating couples
export const createCoupleInputSchema = z.object({
  bride_name: z.string(),
  groom_name: z.string(),
  wedding_date: z.coerce.date(),
  gift_registry_url: z.string().nullable()
});

export type CreateCoupleInput = z.infer<typeof createCoupleInputSchema>;

// Input schemas for creating events
export const createEventInputSchema = z.object({
  couple_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  event_date: z.coerce.date(),
  location: z.string(),
  dress_code: z.string().nullable()
});

export type CreateEventInput = z.infer<typeof createEventInputSchema>;

// Input schemas for creating guests
export const createGuestInputSchema = z.object({
  couple_id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string().email(),
  phone: z.string().nullable(),
  plus_one_allowed: z.boolean()
});

export type CreateGuestInput = z.infer<typeof createGuestInputSchema>;

// Input schemas for creating/updating RSVPs
export const createRsvpInputSchema = z.object({
  guest_id: z.number(),
  event_id: z.number(),
  status: z.enum(['pending', 'attending', 'not_attending']),
  plus_one_attending: z.boolean(),
  plus_one_name: z.string().nullable(),
  dietary_restrictions: z.string().nullable(),
  message: z.string().nullable(),
  song_request: z.string().nullable()
});

export type CreateRsvpInput = z.infer<typeof createRsvpInputSchema>;

// Update schemas
export const updateCoupleInputSchema = z.object({
  id: z.number(),
  bride_name: z.string().optional(),
  groom_name: z.string().optional(),
  wedding_date: z.coerce.date().optional(),
  gift_registry_url: z.string().nullable().optional()
});

export type UpdateCoupleInput = z.infer<typeof updateCoupleInputSchema>;

export const updateEventInputSchema = z.object({
  id: z.number(),
  name: z.string().optional(),
  description: z.string().nullable().optional(),
  event_date: z.coerce.date().optional(),
  location: z.string().optional(),
  dress_code: z.string().nullable().optional()
});

export type UpdateEventInput = z.infer<typeof updateEventInputSchema>;

export const updateGuestInputSchema = z.object({
  id: z.number(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().nullable().optional(),
  plus_one_allowed: z.boolean().optional(),
  invitation_sent: z.boolean().optional()
});

export type UpdateGuestInput = z.infer<typeof updateGuestInputSchema>;

export const updateRsvpInputSchema = z.object({
  id: z.number(),
  status: z.enum(['pending', 'attending', 'not_attending']).optional(),
  plus_one_attending: z.boolean().optional(),
  plus_one_name: z.string().nullable().optional(),
  dietary_restrictions: z.string().nullable().optional(),
  message: z.string().nullable().optional(),
  song_request: z.string().nullable().optional()
});

export type UpdateRsvpInput = z.infer<typeof updateRsvpInputSchema>;

// Query schemas
export const getCoupleByIdSchema = z.object({
  id: z.number()
});

export type GetCoupleByIdInput = z.infer<typeof getCoupleByIdSchema>;

export const getEventsByCoupleIdSchema = z.object({
  couple_id: z.number()
});

export type GetEventsByCoupleIdInput = z.infer<typeof getEventsByCoupleIdSchema>;

export const getGuestsByCoupleIdSchema = z.object({
  couple_id: z.number()
});

export type GetGuestsByCoupleIdInput = z.infer<typeof getGuestsByCoupleIdSchema>;

export const getRsvpsByGuestIdSchema = z.object({
  guest_id: z.number()
});

export type GetRsvpsByGuestIdInput = z.infer<typeof getRsvpsByGuestIdSchema>;

export const getRsvpsByEventIdSchema = z.object({
  event_id: z.number()
});

export type GetRsvpsByEventIdInput = z.infer<typeof getRsvpsByEventIdSchema>;