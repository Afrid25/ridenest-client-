// Server theke bhul ashle ei error throw hoy. message, HTTP status ar field wise error thake
export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

// Shob server call ekhan diye. Path "/auth/me" moto dao, "/api" nijei bose.
// Shofol hole { success, data, meta } return kore, noile ApiError throw kore
export async function api(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    // Server bondho ba internet nai
    throw new ApiError("Cannot reach the server. Please try again.", 0);
  }

  // Server dead hole rewrite HTML error dey, tai json parse fail korle null
  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new ApiError(
      result?.message ?? "Something went wrong. Please try again.",
      response.status,
      result?.errors
    );
  }
  return result;
}
