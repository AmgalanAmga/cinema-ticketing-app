import { Badge } from "@/components/ui";

export const HallBadge = ({ hall }: { hall: HallId }) => {
  return (
    <Badge variant="outline" className="border-white/20 bg-black/60 text-xs font-semibold tracking-widest text-white">
      HALL {hall}
    </Badge>
  );
};
