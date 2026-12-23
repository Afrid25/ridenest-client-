// 3500 -> "BDT 3,500"
export function formatPrice(amount) {
  return `BDT ${new Intl.NumberFormat("en-BD").format(amount)}`;
}

// "2026-12-28" -> "28 Dec 2026". UTC te dekhai, jeno browser timezone e din ek din agey-pichhe na hoy
export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatDateRange(startDate, endDate) {
  return startDate === endDate ? formatDate(startDate) : `${formatDate(startDate)} to ${formatDate(endDate)}`;
}
