import { cn } from "@/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
type CheckoutFieldsType = {
  register: UseFormRegister<CheckoutFieldsData>;
  errors: FieldErrors<CheckoutFieldsData>;
};

export const CheckoutFields = ({ register, errors }: CheckoutFieldsType) => (
  <>
    {(
      [
        {
          key: "name",
          label: "Full name",
          placeholder: "Your full name",
          type: "text",
          complete: "name",
        },
        {
          key: "phone",
          label: "Phone number",
          placeholder: "99112233",
          type: "tel",
          complete: "tel-national",
        },
      ] as const
    ).map((field) => (
      <div key={field.key} className="space-y-2">
        <Label htmlFor={field.key}>
          {field.label}
          <span className="text-primary dark:text-stone-200"> *</span>
        </Label>
        <Input
          id={field.key}
          {...register(field.key)}
          type={field.type}
          inputMode={field.key === "phone" ? "numeric" : undefined}
          pattern={field.key === "phone" ? "[0-9]{8}" : undefined}
          autoComplete={field.complete}
          placeholder={field.placeholder}
          className="h-11"
        />
        <p
          id={`${field.key}-help`}
          className={cn(
            "text-xs",
            errors[field.key]
              ? "text-primary dark:text-stone-200"
              : "text-muted-foreground",
          )}
        >
          {errors[field.key]?.message ||
            (field.key === "phone" ? "Enter your 8-digit phone number." : "")}
        </p>
      </div>
    ))}
  </>
);
