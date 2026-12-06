"use client";

import { useQuery } from "@tanstack/react-query";
import { getSeats } from "@/actions/get-seats";

export const useSeats = (movieId: number, date: string, time: string) =>
  useQuery({
    queryKey: ["seats", movieId, date, time],
    enabled: Boolean(time),
    queryFn: () => getSeats(movieId, date, time),
    refetchInterval: 10_000,
    refetchOnWindowFocus: true,
  });
