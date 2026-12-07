import type { z } from "zod";
import type { HALLS } from "./constants";
import type { checkoutSchema } from "./schemas/booking";

declare global {
  type SeatFile = { bookedSeats: string[]; ticketIds?: string[] };

  type BookingPanelProps = {
    movieId: number;
    title: string;
    poster: string | null;
    hall: HallId;
    dailyTime: string;
  };

  type CheckoutFieldsData = z.infer<typeof checkoutSchema>;

  type Hall = {
    rows: number;
    columns: number;
    removed: string[];
    vipRows: string[];
    aislesAfter: number[];
  };

  type HallId = keyof typeof HALLS;

  type SeatInfo = { id: string; type: "standard" | "vip"; price: number };

  type Movie = {
    id: number;
    title: string;
    overview: string;
    genre_ids: number[];
    vote_average: number;
    poster_path: string | null;
    backdrop_path: string | null;
  };

  type MovieListItem = {
    movie: Movie;
    hall: HallId;
    genre: string;
    nextSlot: string;
  };

  type MovieVideo = {
    key: string;
    site: string;
    type: string;
  };

  type MovieCredit = {
    id: number;
    name: string;
    character: string;
    order: number;
    profile_path: string | null;
  };

  type MovieDetail = Movie & {
    runtime: number;
    genres: { name: string }[];
    videos: { results: MovieVideo[] };
    credits: { cast: MovieCredit[] };
  };

  type Ticket = {
    name: string;
    hall: HallId;
    date: string;
    time: string;
    phone: string;
    total: number;
    movieId: number;
    ticketId: string;
    seats: SeatInfo[];
    createdAt: string;
    movieTitle: string;
    poster: string | null;
    status: "valid" | "used";
  };
}
