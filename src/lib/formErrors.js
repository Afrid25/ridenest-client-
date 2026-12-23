import { ApiError } from "@/lib/api";

// Server er error ke form e dekhai. Field wise error thakle input er niche boshe (return "" ),
// noile form er upor dekhanor message return kore
export function showServerError(error, setFieldError) {
  const fieldErrors = error instanceof ApiError ? Object.entries(error.errors ?? {}) : [];

  if (fieldErrors.length > 0) {
    fieldErrors.forEach(([field, message]) => setFieldError(field, { message: String(message) }));
    return "";
  }
  return error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
}
