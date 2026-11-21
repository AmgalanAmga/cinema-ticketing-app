import { ZodError } from "zod";
import { NextResponse } from "next/server";

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store, private" },
  });

export const apiError = (error: unknown) => {
  if (error instanceof ZodError) {
    const message = error.issues[0]?.message || "Check your input.";
    return json({ error: message }, 400);
  }
  if (error instanceof SyntaxError) {
    return json({ error: "Invalid JSON request." }, 400);
  }
  if (error instanceof Error && error.name === "SeatConflictError") {
    return json({ error: error.message }, 409);
  }

  console.error("CineSeat API operation failed:", error instanceof Error ? error.name : "Unknown error");
  return json({ error: "The service is temporarily unavailable. Please try again." }, 503);
};
