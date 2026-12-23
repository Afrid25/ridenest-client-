import { rentalModeLabels } from "@/lib/data/rentalModes";

const categoryOptions = [
  { value: "car", label: "Car" },
  { value: "bike", label: "Bike" },
];

const optionClass =
  "cursor-pointer rounded-lg border bg-card px-3 py-2 text-sm has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-2 has-focus-visible:ring-primary has-disabled:cursor-not-allowed has-disabled:opacity-50";

// Category ar rental mode ek sathe, karon duto ekta arekta er upor nirbhor kore (bike hole shudhu self drive)
export default function VehicleTypeFields({ register, category, isEdit, error }) {
  const isBike = category === "bike";

  return (
    <>
      <fieldset className="space-y-1.5">
        <legend className="text-sm font-medium">Category</legend>
        {isEdit ? (
          // Category pore bodlano jay na, tai edit e shudhu dekhai
          <p className="text-sm capitalize">{category}</p>
        ) : (
          <div className="flex gap-2">
            {categoryOptions.map((option) => (
              <label key={option.value} className={optionClass}>
                <input type="radio" value={option.value} className="sr-only" {...register("category")} />
                {option.label}
              </label>
            ))}
          </div>
        )}
      </fieldset>

      <fieldset className="space-y-1.5">
        <legend className="text-sm font-medium">Rental modes</legend>
        <div className="flex flex-wrap gap-2">
          {Object.entries(rentalModeLabels).map(([mode, label]) => (
            <label key={mode} className={optionClass}>
              <input
                type="checkbox"
                value={mode}
                className="sr-only"
                disabled={isBike && mode === "with_driver"}
                {...register("rentalModes")}
              />
              {label}
            </label>
          ))}
        </div>
        {isBike && <p className="text-xs text-muted-foreground">Bikes are self drive only.</p>}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </fieldset>
    </>
  );
}
