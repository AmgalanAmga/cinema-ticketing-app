import { z } from "zod";
import { checkoutSchema } from "@/schemas";

export const bookingSchema = checkoutSchema.extend({
  movieId: z.number().int().positive(),
  date: z.string(),
  time: z.string(),
  seats: z.array(z.string()),
});
