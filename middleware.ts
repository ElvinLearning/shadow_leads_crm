import { NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = new Set([
  "/",
  "/home",
  "/cozy",
  "/service",
  "/barbershop-services",
  "/client-flow-system",
  "/barber-tools",
  "/barber-offer",
  "/site",
  "/scripts",
  "/cozy-leads",
  "/collab",
  "/cozy-boss",
  "/projects",
  "/projects/dr-alicia/content-scheduler",
  "/projects/dr-alicia/website",
  "/command-center",
  "/cozy-booking",
  "/login",
  "/portal",
  "/marketing/content-scheduler",
  "/marketing/stats-checker",
  "/marketing/clip-factory",
  "/marketing/ad-grader",
  "/website-builder",
  "/pricing",
  "/services",
  "/process",
  "/about",
  "/free-audit",
  "/free-guide",
  "/guide-printable",
  "/blog",
]);

function isStaticAsset(pathname: string) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/public") ||
    /\.(png|jpg|jpeg|gif|webp|svg|ico|css|js|map|txt|xml|html|pdf|mp4|webm|mov|m4v)$/i.test(pathname)
  );
}

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const normalizedPath = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  if (isStaticAsset(pathname)) return NextResponse.next();

  const adminKey = process.env.SITE_ADMIN_KEY;
  const keyFromQuery = searchParams.get("key");
  const keyFromCookie = req.cookies.get("site_admin_key")?.value;

  // Allow the admin key to be set from any non-static route, including public
  // entry points like /command-center. Otherwise the command-center loads but
  // sidebar links such as /clients redirect back to /cozy because no cookie was
  // ever created.
  if (adminKey && keyFromQuery && keyFromQuery === adminKey) {
    const cleanUrl = new URL(req.url);
    cleanUrl.searchParams.delete("key");

    const res = NextResponse.redirect(cleanUrl);
    res.cookies.set("site_admin_key", adminKey, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  }

  if (PUBLIC_PATHS.has(pathname) || PUBLIC_PATHS.has(normalizedPath)) return NextResponse.next();
  if (pathname.startsWith("/blog/")) return NextResponse.next();
  if (pathname.startsWith("/command-center/")) return NextResponse.next();
  if (pathname === "/jobs" || pathname.startsWith("/jobs/")) return NextResponse.next();
  if (pathname === "/jobos") return NextResponse.next();
  if (pathname.startsWith("/cozy-leads/")) return NextResponse.next();
  if (pathname.startsWith("/cozy-booking/confirmed")) return NextResponse.next();
  if (pathname === "/api/free-audit") return NextResponse.next();
  if (pathname === "/api/barber-leads/export") return NextResponse.next();
  if (pathname === "/api/cozy-leads/scout-intake") return NextResponse.next();

  if (!adminKey) {
    return NextResponse.redirect(new URL("/cozy", req.url));
  }

  if (keyFromCookie === adminKey) return NextResponse.next();

  return NextResponse.redirect(new URL("/cozy", req.url));
}

export const config = {
  matcher: ["/:path*"],
};
