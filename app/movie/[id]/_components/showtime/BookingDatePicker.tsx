import { cn, dateLabel } from "@/utils";
import { Button } from "@/components/ui/button";
import { watchDays } from "@/lib/schedule";

type BookingDatePickerType = {
  date: string;
  onDate: (date: string) => void;
};

export const BookingDatePicker = ({ date, onDate }: BookingDatePickerType) => {
  const days = watchDays(new Date());

  return (
    <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
      {days.map((day, index) => {
        const selectDate = () => onDate(day);

        return (
          <Button
            key={day}
            onClick={selectDate}
            variant={date === day ? "default" : "outline"}
            className={cn("h-16 min-w-24 flex-col rounded-xl", date === day && "bg-primary text-primary-foreground hover:bg-primary/90")}
          >
            <span className="text-xs uppercase opacity-70">{index === 0 ? "Today" : index === 1 ? "Tomorrow" : dateLabel(day, "EEE")}</span>
            <span>{dateLabel(day, "MMM d")}</span>
          </Button>
        );
      })}
    </div>
  );
};
