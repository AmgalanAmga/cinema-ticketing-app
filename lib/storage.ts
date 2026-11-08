import "server-only";
import {
  put,
  head,
  del,
  BlobNotFoundError,
  BlobPreconditionFailedError,
} from "@vercel/blob";
import { mkdir, readFile, writeFile, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";
import { normalizePhone } from "./validation";
import { slotEnd } from "./schedule";
import type { Ticket } from "./types";

type SeatFile = { bookedSeats: string[]; ticketIds?: string[] };
type Snapshot<T> = { data: T; etag?: string; exists: boolean };
export class SeatConflictError extends Error {
  constructor() {
    super("Some of your seats were just booked. Please choose another seat.");
  }
}
export class StorageBusyError extends Error {
  constructor() {
    super("This screening is busy. Please try again in a moment.");
  }
}
const local = !process.env.BLOB_READ_WRITE_TOKEN;
if (local)
  console.warn(
    "CineSeat: no Blob token; using local data/ JSON files. Local storage is for one development server only.",
  );
const localPath = (name: string) => path.join(process.cwd(), "data", name);

async function readJSON<T>(name: string, fallback: T): Promise<Snapshot<T>> {
  if (local) {
    try {
      return {
        data: JSON.parse(await readFile(localPath(name), "utf8")),
        exists: true,
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT")
        return { data: fallback, exists: false };
      throw error;
    }
  }
  try {
    // head = find the private file's URL. A missing file is normal before the first booking.
    const info = await head(name);
    // fetch = read JSON on the server. The private token never reaches a browser.
    // Read the body AND its ETag from one response, so conditional writes match that body.
    const readUrl = new URL(info.url);
    // cache=0 is Blob's private origin-read option; no-store alone only skips Next.js caching.
    readUrl.searchParams.set("cache", "0");
    const response = await fetch(readUrl, {
      headers: {
        Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
        "Cache-Control": "no-cache",
      },
      cache: "no-store",
    });
    if (!response.ok)
      throw new Error("Could not read private booking storage.");
    const etag = response.headers.get("etag");
    if (!etag)
      throw new Error(
        "Booking storage did not return an ETag; refusing an unsafe update.",
      );
    return { data: await response.json(), etag, exists: true };
  } catch (error) {
    if (error instanceof BlobNotFoundError)
      return { data: fallback, exists: false };
    throw error;
  }
}
async function saveJSON<T>(
  name: string,
  data: T,
  snapshot?: Snapshot<unknown>,
) {
  if (local) {
    const file = localPath(name);
    await mkdir(path.dirname(file), { recursive: true });
    const temp = `${file}.${nanoid()}.tmp`;
    await writeFile(temp, JSON.stringify(data, null, 2));
    await rename(temp, file);
    return;
  }
  // put = save JSON. ifMatch prevents replacing somebody else's newer version.
  // The FIRST write uses allowOverwrite:false to atomically create a missing file.
  await put(name, JSON.stringify(data), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: snapshot ? snapshot.exists : true,
    ifMatch: snapshot?.etag,
    cacheControlMaxAge: 0,
    contentType: "application/json",
  });
}
function retryable(error: unknown) {
  return (
    error instanceof BlobPreconditionFailedError ||
    (error instanceof Error && /already exists/i.test(error.message))
  );
}
async function updateJSON<T>(name: string, fallback: T, change: (old: T) => T) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const old = await readJSON(name, fallback);
    try {
      await saveJSON(name, change(old.data), old);
      return;
    } catch (error) {
      if (!retryable(error)) throw error;
    }
  }
  throw new StorageBusyError();
}
// Queue local writes: fs has no multi-file transaction. This is NOT a multi-server lock.
let queue: Promise<unknown> = Promise.resolve();
function serialized<T>(task: () => Promise<T>): Promise<T> {
  if (!local) return task();
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
}
const seatPath = (movieId: number, date: string, time: string) =>
  `showtimes/${movieId}/${date}/${time}.json`;
export async function getBookedSeats(
  movieId: number,
  date: string,
  time: string,
) {
  return (
    await readJSON<SeatFile>(seatPath(movieId, date, time), { bookedSeats: [] })
  ).data.bookedSeats;
}
async function updatePhone(ticket: Ticket) {
  await updateJSON<{ ticketIds: string[] }>(
    `phones/${normalizePhone(ticket.phone)}.json`,
    { ticketIds: [] },
    (old) => ({ ticketIds: [...new Set([...old.ticketIds, ticket.ticketId])] }),
  );
}
export async function createBooking(
  data: Omit<Ticket, "ticketId" | "status" | "createdAt">,
) {
  return serialized(async () => {
    const name = seatPath(data.movieId, data.date, data.time);
    const ticket: Ticket = {
      ...data,
      phone: normalizePhone(data.phone),
      ticketId: nanoid(),
      status: "valid",
      createdAt: new Date().toISOString(),
    };
    const ticketPath = `tickets/${ticket.ticketId}.json`;
    // Follow the data flow: check seats -> save ticket -> reserve seats -> update phone index.
    const initial = await readJSON<SeatFile>(name, { bookedSeats: [] });
    if (data.seats.some((s) => initial.data.bookedSeats.includes(s.id)))
      throw new SeatConflictError();
    await saveJSON(ticketPath, ticket);
    try {
      await updateJSON<SeatFile>(name, { bookedSeats: [] }, (old) => {
        if (data.seats.some((s) => old.bookedSeats.includes(s.id)))
          throw new SeatConflictError();
        return {
          bookedSeats: [...old.bookedSeats, ...data.seats.map((s) => s.id)],
          ticketIds: [...(old.ticketIds || []), ticket.ticketId],
        };
      });
    } catch (error) {
      // del = delete a ticket whose seat reservation failed. Never delete a newer shared seat file.
      const committed = await readJSON<SeatFile>(name, {
        bookedSeats: [],
      }).catch(() => null);
      if (committed?.data.ticketIds?.includes(ticket.ticketId)) {
        await updatePhone(ticket).catch(() => undefined);
        return ticket;
      }
      // If the network outcome is unknown, preserve the prepared ticket for reconciliation.
      if (committed) {
        if (local) await unlink(localPath(ticketPath)).catch(() => undefined);
        else await del(ticketPath).catch(() => undefined);
      }
      throw error;
    }
    // A phone-index failure must NOT tell the customer their committed booking failed.
    // The ticket URL remains valid. Operational reconciliation can repair the index.
    await updatePhone(ticket).catch(() =>
      console.error(
        "CineSeat: phone index needs repair for a committed ticket.",
      ),
    );
    return ticket;
  });
}
export async function getTicket(ticketId: string): Promise<Ticket | null> {
  const ticket = (
    await readJSON<Ticket | null>(`tickets/${ticketId}.json`, null)
  ).data;
  if (!ticket) return null;
  // A prepared ticket is not valid until its seats are committed in the showtime file.
  const seats = (
    await readJSON<SeatFile>(
      seatPath(ticket.movieId, ticket.date, ticket.time),
      { bookedSeats: [] },
    )
  ).data;
  if (!seats.ticketIds?.includes(ticketId)) return null;
  return ticket;
}
export async function getTicketsByPhone(phone: string) {
  const index = await readJSON<{ ticketIds: string[] }>(
    `phones/${normalizePhone(phone)}.json`,
    { ticketIds: [] },
  );
  const tickets = await Promise.all(index.data.ticketIds.map(getTicket));
  return tickets
    .filter((t): t is Ticket => t !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function markCheckedIn(ticketId: string) {
  return serialized(async () => {
    const ticket = await getTicket(ticketId);
    if (!ticket) throw new Error("Ticket not found.");
    await updateJSON<Ticket>(`tickets/${ticketId}.json`, ticket, (old) => {
      if (old.status === "used")
        throw new Error("This ticket has already been checked in.");
      if (slotEnd(old.date, old.time) <= Date.now())
        throw new Error("This ticket has expired.");
      return { ...old, status: "used" };
    });
    return { ...ticket, status: "used" as const };
  });
}
