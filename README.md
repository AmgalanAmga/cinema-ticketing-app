# CineSeat

A cinematic, mobile-first ticket booking app built with Next.js App Router and TypeScript. Beginners can follow JSON files instead of learning a database first.

## Run locally

Use Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local  # Only if you do not already have .env.local
npm run dev
```

Open http://localhost:3000. The supplied `.env.local` is ignored by Git. Never commit credentials.

```bash
npm test
npm run lint
npm run build
npm start
```

`npm test` checks hall capacity, row order, missing seats, and VIP pricing.

## Environment variables

| Variable                | Purpose                                                                       |
| ----------------------- | ----------------------------------------------------------------------------- |
| `TMDB_API_KEY`          | Server-only TMDB API key. Required to retrieve real movies.                   |
| `BLOB_STORE_ID`         | Identifies your Vercel Blob store.                                            |
| `BLOB_READ_WRITE_TOKEN` | Server-only private-store token. Leave empty to use local `data/` JSON files. |
| `STAFF_PIN`             | Staff check-in secret. Choose a strong value before public deployment.        |
| `NEXT_PUBLIC_APP_URL`   | Full app origin, used in QR codes. Local default: `http://localhost:3000`.    |
| `CINEMA_TIMEZONE`       | IANA timezone; defaults to `Asia/Ulaanbaatar`.                                |

Local JSON storage does not need an internet connection. Fetching the TMDB catalog, images, and trailers still does.

## Create a Vercel Blob store

1. In the Vercel project dashboard, open **Storage → Create Storage → Blob**.
2. Choose **Private** access and connect it to your project.
3. Copy the store ID and read/write token from its environment configuration, or run `vercel env pull .env.local` for a linked project.
4. Set `BLOB_STORE_ID` and `BLOB_READ_WRITE_TOKEN`. Restart the development server after changing environment variables.

Only `lib/storage.ts` imports `@vercel/blob`. The browser calls our API, never Blob. A private store is intentionally required: guessing a phone-index path must not expose customer data.

## How data is stored

Each JSON file is a small JavaScript object saved as text:

| Path                                     | Contents                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| `showtimes/{movieId}/{date}/{time}.json` | `bookedSeats` and the IDs of committed tickets.                           |
| `tickets/{ticketId}.json`                | Guest, movie, hall, slot, priced seats, total, status, and creation time. |
| `phones/{normalizedPhone}.json`          | `ticketIds` for a phone lookup.                                           |

For example, `showtimes/123/2026-11-09/19:00.json` belongs to exactly one movie screening. A seat ID like `E4` means row E, seat 4. Ticket IDs are random Nano IDs, not predictable counters.

The booking flow is: read seats → reject conflicts → save ticket → conditionally update seats → update the phone index. A ticket is readable only after its ID appears in the committed screening file. Two simultaneous requests cannot overwrite each other's reservations: existing files use ETag `ifMatch`, and initial creation uses `allowOverwrite: false`. Competing updates retry up to five times.

`fetch` uses `cache: "no-store"` plus Blob's private `cache=0` origin-read query. JSON uploads use `cacheControlMaxAge: 0`. This avoids stale seats and check-in status.

Without a Blob token, the same layout lives under git-ignored `data/`. Writes use temporary files plus rename, and a queue serializes changes within one development process. Do not deploy local storage to Vercel: serverless disk is not persistent.

### Why a real database eventually matters

Conditional writes protect an individual file; they do not make several files one transaction. A process crash can leave an uncommitted ticket. A failed phone-index update can leave a valid ticket accessible by its URL but missing from phone lookup. A network timeout after a committed write can leave the client unsure whether booking succeeded. A commercial service should add transaction-backed storage, idempotency keys, and reconciliation. This app never presents a prepared, uncommitted ticket as valid.

Phone-only lookup is intentionally simple for this lesson; knowing a number is not identity verification. Phone numbers are masked in pages and API responses, but a person who knows the number can retrieve that person's tickets. Before serving real customers, add SMS verification or authenticated accounts, shared rate limiting, and a stronger staff authentication mechanism. Current throttling is per server instance, not a distributed security boundary.

## Learn the code in this order

1. `lib/halls.config.ts`: data creates rows, aisles, missing seats, and VIP seating.
2. `lib/pricing.ts`: standard $8 and VIP $14.
3. `lib/schedule.ts`: movie assignment, seven dates, five three-hour slots, and timezone conversion.
4. `lib/tmdb.ts`: server-only, hourly-cached TMDB requests.
5. `app/movie/[id]/@booking/_components/BookingContext.tsx` and `app/movie/[id]/@booking/_hooks/use-seats.ts`: the provider shares one booking selection between the seat picker, summary, and checkout. The query polls booked seats every ten seconds.
6. `app/movie/[id]/@booking/_components/BookingPanel.tsx`: combine showtime, seats, summary, and checkout.
7. `app/api/bookings/route.ts`: validate input and calculate the authoritative price.
8. `lib/storage.ts`: read and write JSON, handle conflicts.
9. `app/ticket/[ticketId]/_components/TicketCard.tsx` and `app/scan/_components/QrScanner.tsx`: QR, export, share, and scan.

shadcn components were generated with `npx shadcn@latest init` and `npx shadcn@latest add`. They use the Radix Nova preset. Styling is Tailwind utilities and generated theme variables in `app/globals.css` only.

## Schedule assumptions

- All movies on the first TMDB now-playing page are included (usually 20).
- Movies are sorted by numeric TMDB ID, then assigned to halls A, B, C in a cycle.
- `dayOffset` counts days from a fixed calendar epoch. Using “days from today” would change an already-booked date's schedule at midnight.
- Hall slot `s` uses `(s + dayOffset) % movieCount`. Five slots per day; not every movie plays every day.
- Slots start at 10:00, 13:00, 16:00, 19:00, and 22:00. The last ends at 01:00 the following day.
- Edit `DAILY_START_TIMES` for the daily timetable and `SCREENING_HOURS` for the screening duration. Change hall data to edit seating. Seat totals: A 96, B 134, C 60.
- Runtime is displayed but does not change the three-hour booking block.
- The live now-playing roster refreshes hourly. Commercial scheduling should freeze a versioned roster for each advertised date so catalog additions/removals cannot change future assignments. Existing tickets retain their original movie and hall information.
- Up to eight seats per ticket; staff check-in admits the whole ticket's group. Tickets expire at the end of the slot. Used tickets retain “Already used” status.
- There is no payment gateway. Confirming checkout reserves seats immediately.

## Deploy to Vercel

Import this repository, choose Next.js, and set the environment variables above. Use a private Blob store, set `NEXT_PUBLIC_APP_URL` to your HTTPS production URL, and replace the development staff PIN. Deploy with the standard `npm run build` command. A `NEXT_PUBLIC_*` variable is embedded at build time, so changing the QR origin requires a rebuild.

## Test QR codes on a phone

For browsing over LAN, start with `npm run dev -- --hostname 0.0.0.0` and set the public app URL to `http://YOUR_LAN_IP:3000`. Connect both devices to the same Wi-Fi. A ticket QR can open that URL, but browsers generally block camera access over plain LAN HTTP.

For the in-app scanner, use an HTTPS deployment or a tunnel such as `ngrok http 3000`. Set `NEXT_PUBLIC_APP_URL` to the tunnel's HTTPS origin, restart/rebuild, and generate the ticket QR again. Open `/scan`, grant camera permission, and scan a CineSeat ticket. The scanner reads the ticket path from the URL and opens it inside this app. The QR opens details; staff still need the PIN to mark it used.

Download uses `html-to-image`; Share uses the Web Share API when available and clipboard otherwise. Camera behavior depends on device/browser permissions and needs a physical-device check before an event.

## Useful commands

```bash
npm run format  # Format the teaching code
npm test        # Hall layout regression test
npm run lint
npm run build
```

## Parallel routes on the movie page

`/movie/[id]` combines two independent sections in `app/movie/[id]/layout.tsx`:

- `page.tsx` is the implicit `children` slot: details, cast, and trailer.
- `@booking/page.tsx` is the `booking` slot: showtimes, seats, and checkout. The `@booking` folder does not add a URL segment.
- Each slot has its own `loading.tsx` and `error.tsx`. A failed details request leaves booking usable; a booking render failure leaves details visible. Both depend on the catalog, so a catalog outage can affect both.
- Retry refreshes server output and resets the error boundary. Seat availability and checkout request errors continue to use their existing inline handling.
- Both slots validate movie IDs through the request-cached `app/movie/[id]/_lib/movie-page.ts`. Invalid or unlisted movies return not-found UI. Each `default.tsx` also returns not-found for unmatched routes.

To manually check isolation, temporarily throw an error inside either slot page after validating the movie, then open a valid movie URL. Only that section should show its retry card. Remove the throw and click Try again. Also check a direct URL reload, navigation between two movies, and an invalid movie ID.
