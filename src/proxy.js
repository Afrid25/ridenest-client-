import { NextResponse } from "next/server";

// Page load er age shudhu dekhe cookie ache kina. Token thik kina ta dekhte pare na,
// karon JWT_SECRET shudhu Express server e. Asol security server er verifyToken e
export function proxy(request) {
  if (request.cookies.has("token")) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const signInUrl = new URL("/sign-in", request.url);
  signInUrl.searchParams.set("redirect", pathname + search);
  return NextResponse.redirect(signInUrl);
}

export const config = { matcher: ["/dashboard/:path*"] };
