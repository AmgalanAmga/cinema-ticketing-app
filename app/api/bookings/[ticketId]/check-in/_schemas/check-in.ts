import { z } from "zod";

export const checkInSchema = z.object({ pin: z.string().min(1).max(100) });
