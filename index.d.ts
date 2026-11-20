export {};

declare global {
  type Hall = {
    rows: number;
    columns: number;
    aislesAfter: number[];
    removed: string[];
    vipRows: string[];
    staggered: boolean;
    description: string;
  };

  type HallId = keyof typeof import("./lib/halls.config").HALLS;
  type SeatInfo = { id: string; type: "standard" | "vip"; price: number };
  type Movie = {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    genre_ids: number[];
  };
  type MovieDetail = Movie & {
    runtime: number;
    genres: { id: number; name: string }[];
    videos: { results: { key: string; site: string; type: string }[] };
    credits: {
      cast: {
        id: number;
        name: string;
        character: string;
        profile_path: string | null;
      }[];
    };
  };
  type Ticket = {
    ticketId: string;
    name: string;
    phone: string;
    movieId: number;
    movieTitle: string;
    poster: string | null;
    hall: HallId;
    date: string;
    time: string;
    endTime: string;
    seats: SeatInfo[];
    total: number;
    status: "valid" | "used";
    createdAt: string;
  };
}
