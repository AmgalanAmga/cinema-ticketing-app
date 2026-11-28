import { cn } from "@/utils";
import { hallIds } from "@/constants";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

type HallFilterType = {
  hall: string;
  onChange: (hall: string) => void;
};

export const HallFilter = ({ hall, onChange }: HallFilterType) => (
  <div className="mb-7 flex flex-wrap items-center gap-2 border-b pb-5">
    <SlidersHorizontal size={16} className="mr-2 text-muted-foreground" />

    {["all", ...hallIds].map((h) => {
      const selectHall = () => onChange(h);

      return (
        <Button
          key={h}
          size="sm"
          onClick={selectHall}
          variant={hall === h ? "default" : "outline"}
          className={cn("rounded-full", hall === h && "bg-primary text-primary-foreground hover:bg-primary/90")}
        >
          {h === "all" ? "All halls" : `Hall ${h}`}
        </Button>
      );
    })}
  </div>
);
