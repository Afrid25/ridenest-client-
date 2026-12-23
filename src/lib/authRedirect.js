// ?redirect= er value shudhu nijer site er allowed path hote parbe.
// Shudhu string check korle "/\\evil.com" pass kore jay, karon browser "\\" ke "/" bhabe.
// Tai browser er moto new URL() diye parse kori, tarpor origin ar path dui-i check kori
const ALLOWED_PATHS = ["/dashboard", "/vehicles"];
const FAKE_ORIGIN = "http://localhost";

export function getSafeRedirect(value) {
  if (typeof value !== "string") return "";

  try {
    const url = new URL(value, FAKE_ORIGIN);
    if (url.origin !== FAKE_ORIGIN) return "";

    const isAllowedPath = ALLOWED_PATHS.some(
      (path) => url.pathname === path || url.pathname.startsWith(`${path}/`)
    );
    return isAllowedPath ? url.pathname + url.search : "";
  } catch {
    return "";
  }
}

// Sign in <-> sign up er moddhe jawar link, redirect value soho
export function buildAuthLink(path, redirect) {
  if (!redirect) return path;
  return `${path}?redirect=${encodeURIComponent(redirect)}`;
}
