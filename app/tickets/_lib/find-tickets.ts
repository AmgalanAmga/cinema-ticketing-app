export const findTickets = async (phone: string): Promise<Ticket[]> => {
  const response = await fetch(`/api/bookings?phone=${encodeURIComponent(phone)}`, { cache: "no-store" });
  const data = await response.json();

  if (!response.ok) throw new Error(data.error);

  return data.tickets;
};
