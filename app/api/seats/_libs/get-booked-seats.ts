import { readJSON, seatPath, type SeatFile } from "@/lib/server";

export const getBookedSeats = async (movieId: number, date: string, time: string) => {
  return (await readJSON<SeatFile>(seatPath(movieId, date, time), { bookedSeats: [] })).data.bookedSeats;
};
