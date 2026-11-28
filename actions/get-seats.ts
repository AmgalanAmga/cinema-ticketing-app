"use server";

import { readJSON, seatPath } from "@/storage";

export const getSeats = async (movieId: number, date: string, time: string) => {
  try {
    const file = await readJSON<SeatFile>(seatPath(movieId, date, time));

    return { bookedSeats: file?.data.bookedSeats ?? [] };
  } catch (cause) {
    throw new Error("Could not check available seats.", { cause });
  }
};
