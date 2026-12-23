// Public vehicle data. Ei duto function server component e chole, tai browser er "/api" na,
// sorasori API_URL e call kori. cache: "no-store" mane shob somoy notun data
const API_URL = process.env.API_URL ?? "http://localhost:5000";

// Shudhu ei query gulo server e pathai. Baki URL param ignore
const QUERY_KEYS = ["search", "category", "minPrice", "maxPrice", "sort", "page", "limit"];

// Server er error theke user ke dekhanor message. Field error thakle prothom ta (jemon minPrice > maxPrice)
function getErrorMessage(result) {
  const firstFieldError = Object.values(result?.errors ?? {})[0];
  return firstFieldError ?? result?.message ?? "Could not load vehicles. Please try again.";
}

async function requestVehicles(path) {
  const response = await fetch(`${API_URL}/api/vehicles${path}`, { cache: "no-store" });
  // Server dead hole HTML ashte pare, tai json fail korle null
  const result = await response.json().catch(() => null);
  return { response, result };
}

// Response shape: { data, meta }. Error hole throw kori, error.js ta dekhay
export async function getVehicles(params = {}) {
  const query = new URLSearchParams();
  for (const key of QUERY_KEYS) {
    if (typeof params[key] === "string" && params[key] !== "") query.set(key, params[key]);
  }

  const { response, result } = await requestVehicles(`?${query.toString()}`);
  if (!response.ok || !result?.success) throw new Error(getErrorMessage(result));

  return { data: result.data, meta: result.meta };
}

// Na paile null, page tokhon notFound() dekhay. Onno error hole throw
export async function getVehicleById(id) {
  const { response, result } = await requestVehicles(`/${encodeURIComponent(id)}`);
  if (response.status === 404) return null;
  if (!response.ok || !result?.success) throw new Error(getErrorMessage(result));

  return result.data;
}
