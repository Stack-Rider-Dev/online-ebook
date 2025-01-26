import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import verifyToken from "./services/verifyToken";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value || "";

  const publicPaths = ["/", "/about", "/contact", "/corporate-training", "/courses", "/course-details"];
  const authPaths = ["/login", "/signup"];
  const protectedPaths = ["/profile", "/admin", "/manage"];

  // Redirect logged-in users from auth paths to profile
  if (authPaths.includes(pathname) && token) {
    return NextResponse.redirect(new URL("/profile", request.nextUrl));
  }

  // Redirect unauthenticated users from protected paths to login
  if (protectedPaths.includes(pathname) && !token) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }

  if (protectedPaths.includes(pathname) && token) {
    const { role, valid, expired } = await verifyToken(token);

    if (!valid) {
      // Create a response to redirect to the login page
      const redirectResponse = NextResponse.redirect(new URL("/login", request.nextUrl));

      if (expired) {
        // Clear the expired token
        redirectResponse.cookies.set("token", "", { path: "/", maxAge: 0 });
        redirectResponse.headers.set("error", "session-expired");
      }

      return redirectResponse;
    }

    // Check for admin-only paths
    if (isAdminPath(pathname) && role !== "admin") {
      return NextResponse.redirect(new URL("/profile", request.nextUrl));
    }
  }

  return NextResponse.next();
}

// Helper function to check if the path requires admin access
function isAdminPath(path: string): boolean {
  return path.startsWith("/admin") || path.startsWith("/manage");
}

export const config = {
  matcher: ["/login", "/signup", "/profile/:path*", "/admin/:path*", "/manage/:path*"],
};
