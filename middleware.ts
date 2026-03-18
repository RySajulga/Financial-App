import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next.js internals and static assets, unless found in search params
    "/((?!_next|.*\\.(?:css|js|json|jpg|jpeg|png|gif|svg|webp|ico|txt|map|woff|woff2)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};

