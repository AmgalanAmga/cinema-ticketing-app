import { maskPhone } from "./validation";

export const publicTicket = (ticket: Ticket): Ticket => ({
  ticketId: ticket.ticketId,
  name: ticket.name,
  phone: maskPhone(ticket.phone),
  movieId: ticket.movieId,
  movieTitle: ticket.movieTitle,
  poster: ticket.poster,
  hall: ticket.hall,
  date: ticket.date,
  time: ticket.time,
  endTime: ticket.endTime,
  seats: ticket.seats,
  total: ticket.total,
  status: ticket.status,
  createdAt: ticket.createdAt,
});
