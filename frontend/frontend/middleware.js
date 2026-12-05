import { NextResponse } from "next/server";

const clean = (h) =>
  h
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

export function middleware(req) {
  const host = clean(req.headers.get("host") || "").split(":")[0];
  const allowed = (process.env.ALLOWED_HOSTS || "")
    .split(",")
    .map(clean)
    .filter(Boolean);

  if (process.env.NODE_ENV === "production" && !allowed.includes(host)) {
    return new NextResponse(
      `Forbidden: host "${host}" is not allowed. Allowed hosts: ${allowed.join(", ") || "(none set)"}`,
      { status: 403 },
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
