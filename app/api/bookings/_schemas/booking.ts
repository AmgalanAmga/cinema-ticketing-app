import { z } from "zod";
import { checkoutSchema } from "@/schemas";

export const bookingSchema = checkoutSchema.extend({
  movieId: z.number().int().positive(),
  date: z.string(),
  time: z.string(),
  seats: z.array(z.string()).min(1, "Choose between 1 and 8 seats.").max(8, "Choose between 1 and 8 seats."),
});
