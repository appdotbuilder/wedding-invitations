import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import all schemas
import { 
  createCoupleInputSchema,
  getCoupleByIdSchema,
  updateCoupleInputSchema,
  createEventInputSchema,
  getEventsByCoupleIdSchema,
  updateEventInputSchema,
  createGuestInputSchema,
  getGuestsByCoupleIdSchema,
  updateGuestInputSchema,
  createRsvpInputSchema,
  updateRsvpInputSchema,
  getRsvpsByGuestIdSchema,
  getRsvpsByEventIdSchema
} from './schema';

// Import all handlers
import { createCouple } from './handlers/create_couple';
import { getCouples } from './handlers/get_couples';
import { getCoupleById } from './handlers/get_couple_by_id';
import { updateCouple } from './handlers/update_couple';
import { createEvent } from './handlers/create_event';
import { getEventsByCoupleId } from './handlers/get_events_by_couple_id';
import { updateEvent } from './handlers/update_event';
import { createGuest } from './handlers/create_guest';
import { getGuestsByCoupleId } from './handlers/get_guests_by_couple_id';
import { updateGuest } from './handlers/update_guest';
import { createRsvp } from './handlers/create_rsvp';
import { updateRsvp } from './handlers/update_rsvp';
import { getRsvpsByGuestId } from './handlers/get_rsvps_by_guest_id';
import { getRsvpsByEventId } from './handlers/get_rsvps_by_event_id';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Couple routes
  createCouple: publicProcedure
    .input(createCoupleInputSchema)
    .mutation(({ input }) => createCouple(input)),
  
  getCouples: publicProcedure
    .query(() => getCouples()),
  
  getCoupleById: publicProcedure
    .input(getCoupleByIdSchema)
    .query(({ input }) => getCoupleById(input)),
  
  updateCouple: publicProcedure
    .input(updateCoupleInputSchema)
    .mutation(({ input }) => updateCouple(input)),

  // Event routes
  createEvent: publicProcedure
    .input(createEventInputSchema)
    .mutation(({ input }) => createEvent(input)),
  
  getEventsByCoupleId: publicProcedure
    .input(getEventsByCoupleIdSchema)
    .query(({ input }) => getEventsByCoupleId(input)),
  
  updateEvent: publicProcedure
    .input(updateEventInputSchema)
    .mutation(({ input }) => updateEvent(input)),

  // Guest routes
  createGuest: publicProcedure
    .input(createGuestInputSchema)
    .mutation(({ input }) => createGuest(input)),
  
  getGuestsByCoupleId: publicProcedure
    .input(getGuestsByCoupleIdSchema)
    .query(({ input }) => getGuestsByCoupleId(input)),
  
  updateGuest: publicProcedure
    .input(updateGuestInputSchema)
    .mutation(({ input }) => updateGuest(input)),

  // RSVP routes
  createRsvp: publicProcedure
    .input(createRsvpInputSchema)
    .mutation(({ input }) => createRsvp(input)),
  
  updateRsvp: publicProcedure
    .input(updateRsvpInputSchema)
    .mutation(({ input }) => updateRsvp(input)),
  
  getRsvpsByGuestId: publicProcedure
    .input(getRsvpsByGuestIdSchema)
    .query(({ input }) => getRsvpsByGuestId(input)),
  
  getRsvpsByEventId: publicProcedure
    .input(getRsvpsByEventIdSchema)
    .query(({ input }) => getRsvpsByEventId(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Wedding Invitation TRPC server listening at port: ${port}`);
}

start();