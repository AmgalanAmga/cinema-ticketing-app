import { test } from "node:test";
import assert from "node:assert/strict";
import {
  assignHalls,
  getSchedule,
  getShowtimesForMovie,
  isValidShowtime,
  isSlotInPast,
  localDate,
  slotInstant,
  slotEnd,
  watchDays,
} from "../lib/schedule";
import { getHallSeats, hallIds } from "../lib/halls.config";
import { bookingSchema, normalizePhone } from "../lib/validation";
import type { Movie } from "../lib/types";
const movies = Array.from(
  { length: 24 },
  (_, i) =>
    ({
      id: i + 1,
      title: `Movie ${i}`,
      overview: "",
      poster_path: null,
      backdrop_path: null,
      vote_average: 8,
      genre_ids: [],
    }) satisfies Movie,
);
test("halls contain the correct unique seats and VIP pricing", () => {
  assert.deepEqual(
    hallIds.map((h) => getHallSeats(h).length),
    [96, 134, 60],
  );
  for (const h of hallIds) {
    const seats = getHallSeats(h);
    assert.equal(new Set(seats.map((s) => s.id)).size, seats.length);
    assert.ok(seats.every((s) => s.price === (s.type === "vip" ? 14 : 8)));
  }
  assert.ok(!getHallSeats("B").some((s) => s.id === "A1"));
});
test("assignment is stable when TMDB order changes", () =>
  assert.deepEqual(assignHalls(movies), assignHalls([...movies].reverse())));
test("each hall has precisely five nonoverlapping slots for any pool size", () => {
  for (let count = 1; count <= 24; count++)
    for (const hall of hallIds) {
      const list = movies.slice(0, count);
      const slots = getSchedule(hall, "2026-11-09", list);
      assert.equal(new Set(slots.map((s) => s.time)).size, slots.length);
      assert.ok(slots.length === 0 || slots.length === 5);
      for (const slot of slots)
        assert.equal(assignHalls(list)[slot.movieId], hall);
    }
});
test("rotating a date advances the movie by one and can leave movies without slots", () => {
  const first = getSchedule("A", "2026-11-09", movies);
  const second = getSchedule("A", "2026-11-10", movies);
  assert.equal(first[1].movieId, second[0].movieId);
  assert.ok(
    movies
      .filter((m) => assignHalls(movies)[m.id] === "A")
      .some(
        (m) =>
          getShowtimesForMovie(m.id, "A", "2026-11-09", movies).length === 0,
      ),
  );
});
test("Ulaanbaatar midnight and overnight expiration use cinema time", () => {
  assert.equal(localDate(new Date("2026-11-08T16:01:00Z")), "2026-11-09");
  assert.equal(
    new Date(slotInstant("2026-11-08", "22:00")).toISOString(),
    "2026-11-08T14:00:00.000Z",
  );
  assert.equal(
    new Date(slotEnd("2026-11-08", "22:00")).toISOString(),
    "2026-11-08T17:00:00.000Z",
  );
  assert.equal(watchDays(new Date("2026-11-08T16:01:00Z")).length, 7);
});
test("server validation rejects started, wrong-movie, and out-of-range slots", () => {
  const now = new Date("2026-11-09T00:00:00Z");
  const slot = getSchedule("A", "2026-11-09", movies)[0];
  assert.equal(
    isValidShowtime(slot.movieId, slot.date, slot.time, movies, now),
    true,
  );
  assert.equal(
    isValidShowtime(slot.movieId, slot.date, "11:00", movies, now),
    false,
  );
  assert.equal(isValidShowtime(9999, slot.date, slot.time, movies, now), false);
  assert.equal(
    isValidShowtime(slot.movieId, "2027-01-01", slot.time, movies, now),
    false,
  );
  assert.equal(
    isSlotInPast(slot.date, slot.time, slotInstant(slot.date, slot.time)),
    true,
  );
});
test("phone normalization and duplicate seat rejection", () => {
  assert.equal(normalizePhone("9911 2233"), "97699112233");
  assert.equal(normalizePhone("+976 9911 2233"), "97699112233");
  assert.equal(
    bookingSchema.safeParse({
      name: "Test Guest",
      phone: "99112233",
      movieId: 1,
      date: "2026-11-09",
      time: "10:00",
      seats: ["A1", "A1"],
    }).success,
    false,
  );
});
