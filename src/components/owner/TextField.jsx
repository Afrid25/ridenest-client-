import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";

// Label + input + error, vehicle form er sob text/number field e ek-i
export default function TextField({ id, label, error, registration, ...inputProps }) {
  return (
    <FormField id={id} label={label} error={error}>
      <Input
        id={id}
        className="h-10 bg-card"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
        {...registration}
      />
    </FormField>
  );
}
