import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = req.cookies.get("admin_session");
  const isAuth = session?.value === "authenticated";

  if (pathname === "/admin/login") {
    return isAuth
      ? NextResponse.redirect(new URL("/admin/questions", req.url))
      : NextResponse.next();
  }

  if (!isAuth) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
