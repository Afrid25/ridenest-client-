// ?redirect= er value shudhu nijer site er path hote parbe.
// "//evil.com" ba "https://..." dile onno site e pathiye dewa jay, tai oita fela dei
export function getSafeRedirect(value) {
  if (typeof value !== "string") return "";
  if (!value.startsWith("/") || value.startsWith("//")) return "";
  return value;
}

// Sign in <-> sign up er moddhe jawar link, redirect value soho
export function buildAuthLink(path, redirect) {
  if (!redirect) return path;
  return `${path}?redirect=${encodeURIComponent(redirect)}`;
}
