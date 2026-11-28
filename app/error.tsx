"use client";

import { Button } from "@/components/ui/button";

type ErrorPageType = { error: Error; reset: () => void };

const ErrorPage = ({ reset }: ErrorPageType) => {
  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <p className="text-xs uppercase tracking-widest text-primary dark:text-stone-200">A brief intermission</p>
      <h1 className="mt-4 text-3xl font-bold">Something interrupted the show.</h1>
      <p className="my-6 text-sm leading-6 text-muted-foreground">
        We couldn’t load this page. Check your connection and try again. If this continues, check the server’s TMDB and Blob configuration.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
};

export default ErrorPage;
