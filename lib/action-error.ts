import { ZodError } from "zod";

export const actionError = (cause: unknown) => {
  if (cause instanceof ZodError) return { error: cause.issues[0]?.message || "Check your input." };
  if (cause instanceof Error && cause.name === "SeatConflictError") {
    return { error: cause.message, conflict: true };
  }
  console.error("CineSeat operation failed", cause instanceof Error ? cause.name : "Unknown error");
  return { error: "The service is temporarily unavailable. Please try again." };
};
