"use client";

import Link from "next/link";
import { useTransition } from "react";
import { Button } from "@/components/ui";
import { useRouter } from "next/navigation";

const ErrorBoundary = ({ reset }: { reset: () => void }) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <section role="alert" className="mx-auto max-w-3xl rounded-2xl border p-8 text-center">
      <h2 className="text-2xl font-semibold">Movie details are temporarily unavailable.</h2>
      <p className="my-5 text-sm leading-6 text-muted-foreground">
        We couldn’t load the movie details. You can still choose your showtime below if booking is available.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={retry} disabled={pending}>
          {pending ? "Retrying…" : "Try again"}
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back to movies</Link>
        </Button>
      </div>
    </section>
  );
};

export default ErrorBoundary;
