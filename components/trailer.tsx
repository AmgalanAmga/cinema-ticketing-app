"use client";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export function Trailer({
  videoKey,
  title,
}: {
  videoKey: string;
  title: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
        >
          <Play size={16} /> Watch trailer
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl">
        <DialogTitle>{title} · Official trailer</DialogTitle>
        <iframe
          className="aspect-video w-full rounded-lg"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
          title={`${title} trailer`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </DialogContent>
    </Dialog>
  );
}
