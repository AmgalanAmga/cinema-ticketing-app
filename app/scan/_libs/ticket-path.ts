export const getTicketPath = (text: string) => {
  try {
    const { pathname } = new URL(text);
    const ticketId = pathname.split("/")[2];
    if (!ticketId) return null;

    const ticketPath = `/ticket/${ticketId}/details`;
    return pathname === ticketPath ? ticketPath : null;
  } catch {
    return null;
  }
};
