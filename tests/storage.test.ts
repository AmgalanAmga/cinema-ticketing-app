import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
// Import after removing the token: these tests never modify real Blob bookings.
test("local JSON booking, concurrent seat conflict, lookup, and one-time check-in", async () => {
  const previous = process.cwd();
  const folder = await mkdtemp(path.join(tmpdir(), "cineseat-test-"));
  delete process.env.BLOB_READ_WRITE_TOKEN;
  process.chdir(folder);
  try {
    const storage = await import("../lib/storage");
    const booking = {
      name: "Test Guest",
      phone: "99112233",
      movieId: 1,
      movieTitle: "Test Movie",
      poster: null,
      hall: "A" as const,
      date: "2099-01-01",
      time: "10:00",
      endTime: "13:00",
      seats: [{ id: "A1", type: "standard" as const, price: 8 }],
      total: 8,
    };
    const results = await Promise.allSettled([
      storage.createBooking(booking),
      storage.createBooking(booking),
    ]);
    assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
    const conflict = results.find((r) => r.status === "rejected");
    assert.ok(conflict && conflict.reason instanceof storage.SeatConflictError);
    const tickets = await storage.getTicketsByPhone("+976 9911 2233");
    assert.equal(tickets.length, 1);
    assert.deepEqual(
      await storage.getBookedSeats(1, booking.date, booking.time),
      ["A1"],
    );
    assert.equal((await storage.getTicket(tickets[0].ticketId))?.total, 8);
    const checks = await Promise.allSettled([
      storage.markCheckedIn(tickets[0].ticketId),
      storage.markCheckedIn(tickets[0].ticketId),
    ]);
    assert.equal(checks.filter((r) => r.status === "fulfilled").length, 1);
    assert.equal(
      (await storage.getTicket(tickets[0].ticketId))?.status,
      "used",
    );
    const expired = await storage.createBooking({
      ...booking,
      date: "2000-01-01",
    });
    await assert.rejects(
      () => storage.markCheckedIn(expired.ticketId),
      /expired/,
    );
    assert.equal(await storage.getTicket("missing"), null);
  } finally {
    process.chdir(previous);
    await rm(folder, { recursive: true, force: true });
  }
});
