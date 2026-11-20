import { z } from "zod";
export const normalizePhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 8 ? "976" + digits : digits;
};
export const phoneSchema = z
  .string()
  .trim()
  .refine(
    (value) =>
      /^(?:\+?[1-9][\d ()-]{7,19})$/.test(value) &&
      /^[1-9]\d{7,14}$/.test(normalizePhone(value)),
    "Enter 8 local digits or an international number, e.g. +976 9911 2233.",
  );
export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: phoneSchema,
  email: z.union([z.email(), z.literal("")]).optional(),
});
export const bookingSchema = checkoutSchema.extend({
  movieId: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  seats: z
    .array(z.string().regex(/^[A-Z]\d{1,2}$/))
    .min(1)
    .max(8)
    .refine((s) => new Set(s).size === s.length, "Choose distinct seats."),
});
export const ticketIdSchema = z.string().regex(/^[A-Za-z0-9_-]{21}$/);
export const maskPhone = (phone: string) =>
  `+${phone.startsWith("976") ? "976" : ""} ••• ••${phone.slice(-2)}`;
