const maskPhone = (phone: string) => `•••• ••${phone.slice(-2)}`;

export const publicTicket = ({ name, hall, date, time, seats, total, poster, status, movieId, ticketId, createdAt, movieTitle, phone }: Ticket): Ticket => ({
  name,
  hall,
  date,
  time,
  seats,
  total,
  poster,
  status,
  movieId,
  ticketId,
  createdAt,
  movieTitle,
  phone: maskPhone(phone),
});
