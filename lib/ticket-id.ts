// UUIDs and older ticket IDs are both safe as a single storage filename.
export const isTicketId = (ticketId: string) => /^[A-Za-z0-9_-]{1,128}$/.test(ticketId);
