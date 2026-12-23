const roleOptions = [
  { value: "customer", title: "Customer", text: "Rent vehicles" },
  { value: "owner", title: "Owner", text: "List my vehicles" },
];

// Customer na owner, duto radio. fieldset + legend diye screen reader eke group hishebe pay
export default function RoleSelect({ error, registerProps }) {
  return (
    <fieldset className="space-y-1.5">
      <legend className="text-sm font-medium">I want to</legend>
      <div className="grid grid-cols-2 gap-2">
        {roleOptions.map((option) => (
          <label
            key={option.value}
            className="cursor-pointer rounded-lg border bg-card p-3 text-sm has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-2 has-focus-visible:ring-primary"
          >
            <input type="radio" value={option.value} className="sr-only" {...registerProps} />
            <span className="block font-semibold">{option.title}</span>
            <span className="block text-muted-foreground">{option.text}</span>
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
