import { cn, dateLabel } from "@/utils";
import { Button } from "@/components/ui/button";

type BookingDatePickerType = {
  days: string[];
  date: string;
  onDate: (date: string) => void;
};

export const BookingDatePicker = ({
  days,
  date,
  onDate,
}: BookingDatePickerType) => (
  <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
    {days.map((d, i) => {
      const selectDate = () => onDate(d);
      return (
        <Button
          key={d}
          onClick={selectDate}
          variant={date === d ? "default" : "outline"}
          className={cn(
            "h-16 min-w-24 flex-col rounded-xl",
            date === d &&
              "bg-primary text-primary-foreground hover:bg-primary/90",
          )}
        >
          <span className="text-xs uppercase opacity-70">
            {i === 0 ? "Today" : i === 1 ? "Tomorrow" : dateLabel(d, "EEE")}
          </span>
          <span>{dateLabel(d, "MMM d")}</span>
        </Button>
      );
    })}
  </div>
);
