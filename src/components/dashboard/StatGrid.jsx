import StatCard from "@/components/dashboard/StatCard";

// cards: [{ label, value }]. Mobile e 2 column, boro screen e shob card ek line e (admin er 5 ta, baki 4 ta)
export default function StatGrid({ cards }) {
  const desktopColumns = cards.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";

  return (
    <div className={`grid grid-cols-2 gap-3 ${desktopColumns}`}>
      {cards.map((card) => (
        <StatCard key={card.label} label={card.label} value={card.value} />
      ))}
    </div>
  );
}
