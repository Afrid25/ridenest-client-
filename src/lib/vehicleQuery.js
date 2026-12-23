// Filter URL e thake. Ei duto function URL er query string tairi kore

// Server page er searchParams object ke URLSearchParams e bodlai
export function toSearchParams(params) {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") searchParams.set(key, value);
  }
  return searchParams;
}

// changes er faka value mane filter muche dewa.
// Filter change korle page abar 1 theke shuru, karon notun result e page 5 nao thakte pare
export function buildQueryString(currentParams, changes) {
  const nextParams = new URLSearchParams(currentParams.toString());

  for (const [key, value] of Object.entries(changes)) {
    if (value) nextParams.set(key, value);
    else nextParams.delete(key);
  }
  if (!("page" in changes)) nextParams.delete("page");

  return nextParams.toString();
}
