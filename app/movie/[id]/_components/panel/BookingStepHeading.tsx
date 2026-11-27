type BookingStepHeadingProps = { step: string; title: string; detail: string };

export const BookingStepHeading = ({
  step,
  title,
  detail,
}: BookingStepHeadingProps) => (
  <div className="mb-6 flex items-center gap-3">
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">
      {step}
    </span>
    <h2 className="text-xl font-semibold">{title}</h2>
    <span className="ml-auto text-xs text-muted-foreground">{detail}</span>
  </div>
);
