import { Skeleton } from "@/components/ui/skeleton";
const Loading = () => {
  return (
    <div
      className="mx-auto max-w-7xl space-y-8 px-6 py-10"
      aria-label="Loading movies"
    >
      <Skeleton className="h-80 w-full rounded-2xl" />
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="aspect-[2/3] rounded-xl" />
        ))}
      </div>
    </div>
  );
};

export default Loading;
