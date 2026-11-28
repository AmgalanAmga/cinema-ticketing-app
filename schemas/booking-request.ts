import { z } from "zod";
import { hallIds } from "@/constants";
import { checkoutSchema } from "@/schemas/booking";

const seatSchema = z.object({
  id: z.string(),
  type: z.enum(["standard", "vip"]),
  price: z.number().nonnegative(),
});

export const bookingSchema = checkoutSchema.extend({
  movieId: z.number().int().positive(),
  date: z.string(),
  time: z.string(),
  hall: z.enum(hallIds),
  seats: z.array(seatSchema).min(1, "Choose between 1 and 8 seats.").max(8, "Choose between 1 and 8 seats."),
});

export type BookingInput = z.input<typeof bookingSchema>;
