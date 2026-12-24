// { page: 1, status: "" } -> "?page=1". Khali value baad dey, jeno server e faltu filter na jay
export function buildQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== undefined && value !== null) query.set(key, value);
  });
  return `?${query.toString()}`;
}
