import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

// Production runs on *.vercel.app, where Clerk can't get its own subdomain, so its API is served from
// /__clerk on our domain (ClerkProvider's proxyUrl in layout.tsx). Development keys talk to Clerk directly.
const clerk = clerkMiddleware({
  frontendApiProxy: { enabled: !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") },
});

// A Clerk development instance answers a cookie-less HTML request with a 307 to clerk.accounts.dev,
// so link-preview and search bots never reach the page. Pages don't read auth on the server, so
// visitors without a Clerk cookie skip it; clerk-js still signs them in on the client.
export default function proxy(req: NextRequest, event: NextFetchEvent) {
  const path = req.nextUrl.pathname;
  const server = /^\/(api|trpc|__clerk)(\/|$)/.test(path);
  const known = req.nextUrl.searchParams.has("__clerk_handshake") || req.cookies.getAll().some((c) => c.name.startsWith("__c"));
  return server || known ? clerk(req, event) : NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
