import { NextResponse, type NextRequest } from "next/server";

// Authentication is enforced by server-side page/API guards.
// Avoid a second proxy-level session check that can reject a valid Neon Auth cookie.
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!auth/|api/auth|_next/static|_next/image|favicon.ico).*)"
  ]
};
