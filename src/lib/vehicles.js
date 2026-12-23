import { mockVehicles } from "@/lib/data/mockVehicles";

// Server ready hole ei duto function er bhitor fetch diye bodle dibo, component e kono change lagbe na.
// Rules database/SEARCH_FILTER_SORT_PAGINATION.md er moto

const DEFAULT_LIMIT = 12;
const MAX_LIMIT = 24;
const CATEGORIES = ["car", "bike"];

const sorters = {
  latest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  price_asc: (a, b) => a.pricePerDay - b.pricePerDay,
  price_desc: (a, b) => b.pricePerDay - a.pricePerDay,
};

// URL er value shob string, tai number banai. Thik na hole undefined
function toWholeNumber(value, minimum) {
  const number = Number(value);
  if (value === undefined || value === "" || !Number.isInteger(number) || number < minimum) {
    return undefined;
  }
  return number;
}

// Query value gulo clean kore ek jaygay rakhi
function parseParams(params = {}) {
  const search = String(params.search ?? "").trim().slice(0, 50).toLowerCase();
  const limit = Math.min(toWholeNumber(params.limit, 1) ?? DEFAULT_LIMIT, MAX_LIMIT);

  return {
    search,
    category: CATEGORIES.includes(params.category) ? params.category : undefined,
    minPrice: toWholeNumber(params.minPrice, 0),
    maxPrice: toWholeNumber(params.maxPrice, 0),
    sort: sorters[params.sort] ? params.sort : "latest",
    page: toWholeNumber(params.page, 1) ?? 1,
    limit,
  };
}

function matchesFilters(vehicle, { search, category, minPrice, maxPrice }) {
  if (vehicle.status !== "published") return false;
  if (category && vehicle.category !== category) return false;
  if (minPrice !== undefined && vehicle.pricePerDay < minPrice) return false;
  if (maxPrice !== undefined && vehicle.pricePerDay > maxPrice) return false;
  if (!search) return true;

  const searchableText = `${vehicle.title} ${vehicle.brand} ${vehicle.location}`.toLowerCase();
  return searchableText.includes(search);
}

// Response shape API er moto: { data, meta }
export async function getVehicles(params) {
  const query = parseParams(params);

  // Server o ei case e 400 dey
  if (query.minPrice !== undefined && query.maxPrice !== undefined && query.minPrice > query.maxPrice) {
    throw new Error("Minimum price cannot be higher than maximum price.");
  }

  const matched = mockVehicles.filter((vehicle) => matchesFilters(vehicle, query)).sort(sorters[query.sort]);
  const start = (query.page - 1) * query.limit;

  return {
    data: matched.slice(start, start + query.limit),
    meta: {
      page: query.page,
      limit: query.limit,
      total: matched.length,
      totalPages: Math.ceil(matched.length / query.limit),
    },
  };
}

// Details page (Milestone 4) e lagbe. Na paile null, page tokhon notFound() dekhabe
export async function getVehicleById(id) {
  const vehicle = mockVehicles.find((item) => item._id === id && item.status === "published");
  return vehicle ?? null;
}
