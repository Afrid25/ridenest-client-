// Chart package chhara bar: width % ta sob_chaye boro value er sathe tulona kore. items: [{ label, value, display }]
export default function BarList({ title, items }) {
  const maxValue = Math.max(...items.map((item) => item.value), 0);

  const getWidth = (value) => (maxValue === 0 ? 0 : Math.round((value / maxValue) * 100));

  return (
    <section aria-label={title} className="rounded-xl border bg-card p-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {items.length === 0 && <p className="mt-2 text-sm text-muted-foreground">Nothing to show yet.</p>}
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <div className="flex justify-between gap-3 text-sm">
              <span>{item.label}</span>
              <span className="font-semibold">{item.display ?? item.value}</span>
            </div>
            {/* Bar er rong --primary, width inline karon eta data theke ashe */}
            <div className="mt-1 h-2 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary" style={{ width: `${getWidth(item.value)}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
