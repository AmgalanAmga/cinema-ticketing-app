"use client";

import { getSeats } from "@/actions/get-seats";
import { useQuery } from "@tanstack/react-query";

export const useSeats = (movieId: number, date: string, time: string) => {
  return useQuery<{ bookedSeats: string[] }>({
    queryKey: ["seats", movieId, date, time],
    enabled: !!time,
    queryFn: async () => {
      try {
        const data = await getSeats(movieId, date, time);
        if ("error" in data) throw new Error(data.error);
        return data;
      } catch (error) {
        throw error instanceof Error
          ? error
          : new Error("Could not check available seats.");
      }
    },
    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  });
};
