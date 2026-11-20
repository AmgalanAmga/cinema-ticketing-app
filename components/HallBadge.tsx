import { Badge } from "@/components/ui/badge";
import type { HallId } from "@/lib/types";
type HallBadgeType = { hall: HallId };

export const HallBadge = ({ hall }: HallBadgeType) => {
  return (
    <Badge
      variant="outline"
      className="border-white/20 bg-black/60 text-[10px] font-semibold tracking-widest text-white"
    >
      HALL {hall}
    </Badge>
  );
};
