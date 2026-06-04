import { NextRequest, NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

const AUTH_PATHS = ["/login", "/sign-up", "/forgot-password", "/reset-password"];

function getProjectRef() {
  const env = getSupabaseEnv();
  if (!env?.url) return null;

  try {
    const hostname = new URL(env.url).hostname;
    return hostname.split(".")[0] ?? null;
  } catch {
    return null;
  }
}
// krishnan
function hasAuthCookie(request: NextRequest) {
  const projectRef = getProjectRef();
  if (!projectRef) return false;

  const cookiePrefix = `sb-${projectRef}-auth-token`;
  return request.cookies.getAll().some((cookie) => cookie.name.startsWith(cookiePrefix));
}

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next({ request });
  const isAuthPath = AUTH_PATHS.includes(request.nextUrl.pathname);
  const isProtectedPath =
    request.nextUrl.pathname === "/" ||
    request.nextUrl.pathname.startsWith("/revision") ||
    request.nextUrl.pathname.startsWith("/notes") ||
    /^[a-z-]+$/.test(request.nextUrl.pathname.slice(1));

  const isAuthed = hasAuthCookie(request);

  if (!isAuthed && isProtectedPath && !isAuthPath) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthed && isAuthPath) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}
