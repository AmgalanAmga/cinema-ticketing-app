"use client";
import { useQuery } from "@tanstack/react-query";
export const useSeats = (movieId: number, date: string, time: string) => {
  return useQuery<{ bookedSeats: string[] }>({
    queryKey: ["seats", movieId, date, time],
    enabled: !!time,
    queryFn: async () => {
      const res = await fetch(
        `/api/seats?${new URLSearchParams({ movieId: String(movieId), date, time })}`,
        { cache: "no-store" },
      );
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Could not check available seats.");
      return data;
    },
    refetchInterval: 10000,
    refetchOnWindowFocus: true,
  });
};
