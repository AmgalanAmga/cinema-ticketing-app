"use server";

import { readJSON, seatPath, type SeatFile } from "@/storage";
import { seatQuerySchema } from "@/schemas/seat-query";
import { actionError } from "@/lib/action-error";

export const getSeats = async (movieId: number, date: string, time: string) => {
  try {
    seatQuerySchema.parse({ movieId, date, time });
    const file = await readJSON<SeatFile>(seatPath(movieId, date, time));
    return { bookedSeats: file?.data.bookedSeats ?? [] };
  } catch (error) {
    return actionError(error);
  }
};
