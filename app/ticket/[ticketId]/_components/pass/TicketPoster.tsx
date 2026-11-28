import Image from "next/image";
import { Film } from "lucide-react";
import { useState } from "react";

export const TicketPoster = ({
  poster,
  title,
}: {
  poster: Ticket["poster"];
  title: string;
}) => {
  const [failedPoster, setFailedPoster] = useState<string | null>(null);
  return (
    <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded bg-muted ring-1 ring-border">
      {poster && poster !== failedPoster ? (
        <Image
          src={`https://image.tmdb.org/t/p/w500${poster}`}
          alt={`${title} poster`}
          fill
          sizes="80px"
          loading="eager"
          className="object-contain"
          onError={() => setFailedPoster(poster)}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 p-1 text-center">
          <Film aria-hidden size={28} />
          <span className="line-clamp-3 break-words text-xs">{title}</span>
        </div>
      )}
    </div>
  );
};
