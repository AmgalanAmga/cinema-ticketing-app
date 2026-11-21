export type SeatFile = { bookedSeats: string[]; ticketIds?: string[] };

export const seatPath = (movieId: number, date: string, time: string) => `showtimes/${movieId}/${date}/${time}.json`;
