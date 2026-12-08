import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const isClerkEnabled = clerkKey && clerkKey.startsWith("pk_");

const isPublicRoute = createRouteMatcher([
  '/',
  '/about(.*)',
  '/projects(.*)',
  '/blogs(.*)',
  '/team(.*)',
  '/contact(.*)',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/(.*)',
  '/past-presidents(.*)',
  '/privacy(.*)',
  '/terms(.*)',
  '/sitemap.xml',
  '/robots.txt',
  '/llms.txt',
  '/llm(.*)',
  '/awards(.*)',
  '/unsubscribe(.*)',
  '/.well-known/(.*)',
]);

export default isClerkEnabled
  ? clerkMiddleware(async (auth, req) => {
      const isPublic = isPublicRoute(req);
      const isApiAdmin = req.nextUrl.pathname.startsWith("/api/admin");
      const isAdminPage = req.nextUrl.pathname.startsWith("/admin");

      // Only the admin area needs a session. Every other route is public, so unknown
      // URLs fall through to the designed 404 instead of bouncing to the sign-in page.
      // (isPublic is kept for reference/documentation of the public surface.)
      void isPublic;
      if (isAdminPage || isApiAdmin) {
        await auth.protect();
      }
    })
  : function middleware(_req: NextRequest) {
      return NextResponse.next();
    };

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
