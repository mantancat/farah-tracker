import { NextResponse } from "next/server";

const AUTH_PASSWORD = process.env.APP_PASSWORD || "mohmad";

function isAuthorized(request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Basic ")) return false;

  const token = authHeader.slice(6).trim();
  if (!token) return false;

  try {
    const decoded = atob(token);
    const sep = decoded.indexOf(":");
    if (sep < 0) return false;
    const password = decoded.slice(sep + 1);
    return password === AUTH_PASSWORD;
  } catch {
    return false;
  }
}

export function middleware(request) {
  if (isAuthorized(request)) {
    return NextResponse.next();
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Fareezy Tracker", charset="UTF-8"'
    }
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};

