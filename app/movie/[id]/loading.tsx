import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <section
      role="status"
      aria-label="Loading movie details"
      className="mx-auto max-w-7xl space-y-6 px-5 py-10 sm:px-8"
    >
      <span className="sr-only">Loading movie details…</span>
      <Skeleton className="h-10 w-64 max-w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-64 w-full rounded-2xl" />
    </section>
  );
};

export default Loading;
