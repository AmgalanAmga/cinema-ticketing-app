import { readJSON, seatPath, type SeatFile } from "@/storage";

export const getBookedSeats = async (movieId: number, date: string, time: string) => {
  const file = await readJSON<SeatFile>(seatPath(movieId, date, time));
  return file?.data.bookedSeats ?? [];
};
