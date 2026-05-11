import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Only protect admin routes
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Allow login page through always
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Check for supabase auth cookie
  const cookies = request.cookies;
  const hasSession = cookies.getAll().some(
    (c) => c.name.includes("supabase") && c.name.includes("auth")
  );

  // Also check for access token cookie set by supabase-js
  const hasAccessToken =
    cookies.get("sb-access-token") ||
    cookies.get("sb-" + process.env.NEXT_PUBLIC_SUPABASE_URL?.split("//")[1]?.split(".")[0] + "-auth-token");

  if (!hasSession && !hasAccessToken) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
