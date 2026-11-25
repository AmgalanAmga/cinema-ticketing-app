export const getTicketStatus = (ticket: Ticket) => ticket.status === "used" ? "Already used" : "Valid";
