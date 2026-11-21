import { isTicketId } from "@/lib/ticket-id";
export const isTicketDetailsPath = (pathname: string) => {
  const parts = pathname.split("/");
  return parts.length === 4 && parts[1] === "ticket" && isTicketId(parts[2]) && parts[3] === "details";
};
