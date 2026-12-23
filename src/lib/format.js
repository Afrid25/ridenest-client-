// 3500 -> "BDT 3,500"
export function formatPrice(amount) {
  return `BDT ${new Intl.NumberFormat("en-BD").format(amount)}`;
}
