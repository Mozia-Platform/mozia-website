import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteConfig } from "@/lib/config";

export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };

export function middleware(request: NextRequest) {
  if (
    siteConfig.maintenance &&
    !request.nextUrl.pathname.startsWith("/maintenance")
  ) {
    return NextResponse.redirect(new URL("/maintenance", request.url));
  }
  return NextResponse.next();
}
