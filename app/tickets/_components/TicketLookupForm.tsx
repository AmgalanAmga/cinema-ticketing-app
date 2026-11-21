import { Search } from "lucide-react";
import { useTicketLookup } from "../_hooks";
import { Input, Label, Button } from "@/components/ui";

type TicketLookupFormProps = { onResults: (tickets: Ticket[] | null) => void };

export const TicketLookupForm = ({ onResults }: TicketLookupFormProps) => {
  const { phone, setPhone, busy, error, search } = useTicketLookup(onResults);
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value);

  return (
    <form onSubmit={search} className="space-y-3 rounded-2xl border bg-card p-6">
      <Label htmlFor="lookup-phone">Phone number</Label>
      <Input
        required
        type="tel"
        value={phone}
        className="h-12"
        id="lookup-phone"
        pattern="[0-9]{8}"
        inputMode="numeric"
        placeholder="99112233"
        autoComplete="tel-national"
        onChange={handlePhoneChange}
      />

      <p className="text-xs text-muted-foreground">Enter your 8-digit phone number.</p>

      <Button disabled={busy} className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">
        <Search size={16} />
        {busy ? "Finding your tickets…" : "Find my tickets"}
      </Button>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
};
