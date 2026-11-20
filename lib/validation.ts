import { z } from "zod";

export const phoneSchema = z.string().regex(/^[0-9]{8}$/, "Enter exactly 8 digits, e.g. 99112233.");

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: phoneSchema,
});

export const bookingSchema = checkoutSchema.extend({
  movieId: z.number().int().positive(),
  date: z.string(),
  time: z.string(),
  seats: z.array(z.string()),
});

export const maskPhone = (phone: string) => `•••• ••${phone.slice(-2)}`;
