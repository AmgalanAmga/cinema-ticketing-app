export {};

declare global {
  type Hall = {
    rows: number;
    columns: number;
    removed: string[];
    vipRows: string[];
    staggered: boolean;
    aislesAfter: number[];
  };

  type HallId = keyof typeof import("./constants").HALLS;

  type SeatInfo = { id: string; type: "standard" | "vip"; price: number };

  type Screening = {
    date: string;
    time: string;
    movieId: number;
    endTime: string;
    started: boolean;
  };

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

  type MovieDetail = Movie & {
    runtime: number;
    genres: { name: string }[];
    videos: {
      results: {
        key: string;
        site: string;
        type: string;
      }[];
    };
    credits: {
      cast: { name: string }[];
    };
  };

  type Ticket = {
    name: string;
    hall: HallId;
    date: string;
    time: string;
    phone: string;
    total: number;
    movieId: number;
    endTime: string;
    ticketId: string;
    seats: SeatInfo[];
    createdAt: string;
    movieTitle: string;
    poster: string | null;
    status: "valid" | "used";
  };
}
