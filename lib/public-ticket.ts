const maskPhone = (phone: string) => `•••• ••${phone.slice(-2)}`;

export const publicTicket = (ticket: Ticket): Ticket => ({
  name: ticket.name,
  hall: ticket.hall,
  date: ticket.date,
  time: ticket.time,
  seats: ticket.seats,
  total: ticket.total,
  poster: ticket.poster,
  status: ticket.status,
  movieId: ticket.movieId,
  endTime: ticket.endTime,
  ticketId: ticket.ticketId,
  createdAt: ticket.createdAt,
  movieTitle: ticket.movieTitle,
  phone: maskPhone(ticket.phone),
});
