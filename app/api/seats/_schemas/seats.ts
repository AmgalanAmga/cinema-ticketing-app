import { z } from "zod";

export const seatQuerySchema = z.object({
  movieId: z.coerce.number().int().positive(),
  date: z.iso.date(),
  time: z.iso.time({ precision: -1 }),
});
