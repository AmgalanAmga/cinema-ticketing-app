"use client";

import { getSeats } from "@/actions/get-seats";
import { useQuery } from "@tanstack/react-query";

export const useSeats = (movieId: number, date: string, time: string) => {
  return useQuery<{ bookedSeats: string[] }>({
    queryKey: ["seats", movieId, date, time],
    enabled: !!time,
    queryFn: async () => {
      const data = await getSeats(movieId, date, time);
      if ("error" in data) throw new Error(data.error);
      return data;
    },
    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  });
};
