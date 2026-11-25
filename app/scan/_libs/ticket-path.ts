export const getTicketPath = (text: string) => {
  try {
    const { pathname, searchParams } = new URL(text);
    const match = pathname.match(/^\/ticket\/([A-Za-z0-9_-]{1,128})(\/details)?$/);
    if (!match) return null;

    const [, ticketId, legacyDetails] = match;
    if (!legacyDetails && searchParams.get("qr") !== "1") return null;
    return `/ticket/${ticketId}?qr=1`;
  } catch {
    return null;
  }
};
