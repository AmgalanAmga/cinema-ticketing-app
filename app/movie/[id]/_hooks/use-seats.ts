"use client";

import { useEffect, useState } from "react";
import { getSeats } from "@/actions/get-seats";

type SeatData = { bookedSeats: string[] };

type SeatRequestState = {
  queryKey: string;
  refreshCount: number;
  data?: SeatData;
  error?: Error;
};

export const useSeats = (movieId: number, date: string, time: string) => {
  const [refreshCount, setRefreshCount] = useState(0);
  const [requestState, setRequestState] = useState<SeatRequestState>();

  const queryKey = JSON.stringify([movieId, date, time]);
  const hasCurrentResult =
    time !== "" &&
    requestState?.queryKey === queryKey &&
    requestState.refreshCount === refreshCount;

  useEffect(() => {
    if (!time) return;

    let ignoreResult = false;

    const loadSeats = async () => {
      try {
        const data = await getSeats(movieId, date, time);

        if (!ignoreResult) {
          setRequestState({ queryKey, refreshCount, data });
        }
      } catch (cause) {
        if (ignoreResult) return;

        const error =
          cause instanceof Error
            ? cause
            : new Error("Could not check available seats.");

        setRequestState({ queryKey, refreshCount, error });
      }
    };

    void loadSeats();

    return () => {
      ignoreResult = true;
    };
  }, [movieId, date, time, queryKey, refreshCount]);

  const resultIsCurrent = hasCurrentResult ? requestState : undefined;

  return {
    data: resultIsCurrent?.data,
    error: resultIsCurrent?.error,
    isPending: Boolean(time) && !hasCurrentResult,
    isError: Boolean(resultIsCurrent?.error),
    refetch: () => setRefreshCount((count) => count + 1),
  };
};
