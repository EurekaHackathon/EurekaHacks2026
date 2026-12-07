import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: [
    "/code-of-conduct",
    "/contact",
    "/dashboard/:path*",
    "/login",
    "/nfc",
    "/pink",
    "/privacy-policy",
    "/register",
    "/request-password-reset",
    "/reset-password",
    "/reset-password-prompt",
    "/reset-password-success",
    "/resume.pdf",
    "/verify-email",
    "/verify-email-prompt",
  ],
};
