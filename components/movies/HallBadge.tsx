import { Badge } from "@/components/ui/badge";
type HallBadgeType = { hall: HallId };

export const HallBadge = ({ hall }: HallBadgeType) => {
  return (
    <Badge
      variant="outline"
      className="border-white/20 bg-black/60 text-xs font-semibold tracking-widest text-white"
    >
      HALL {hall}
    </Badge>
  );
};
