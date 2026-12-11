import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SECTIONS = new Set([
  "home",
  "about",
  "skills",
  "experience",
  "education",
  "contact",
]);

export function middleware(request: NextRequest) {
  const segment = request.nextUrl.pathname.replace(/^\//, "");

  if (segment === "home") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (SECTIONS.has(segment)) {
    return NextResponse.rewrite(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/home", "/about", "/skills", "/experience", "/education", "/contact"],
};
