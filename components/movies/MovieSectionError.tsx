"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

type MovieSectionErrorType = {
  title: string;
  description: string;
  reset: () => void;
};

export const MovieSectionError = ({
  title,
  description,
  reset,
}: MovieSectionErrorType) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const retry = () => {
    // Fetch fresh server output as well as resetting the client error boundary.
    startTransition(() => {
      router.refresh();
      reset();
    });
  };
  return (
    <section
      role="alert"
      className="mx-auto max-w-3xl rounded-2xl border p-8 text-center"
    >
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="my-5 text-sm leading-6 text-muted-foreground">
        {description}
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
