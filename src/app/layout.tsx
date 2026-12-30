import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FavoritesProvider } from "@/components/Favorites";
import { SITE_URL } from "@/lib/spot-rules";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SPOTSK8r — 한국 스케이트 스팟 지도",
  description: "스케이터가 함께 만드는 한국 스케이트 스팟 지도",
  openGraph: { siteName: "SPOTSK8r", locale: "ko_KR", type: "website" },
  twitter: { card: "summary_large_image" },
  appleWebApp: { capable: true, title: "SPOTSK8r", statusBarStyle: "default" },
};

// Production Clerk goes through our own domain; see src/proxy.ts.
const clerkProxy = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") ? { proxyUrl: `${SITE_URL}/__clerk` } : {};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f2f2f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full">
        <ClerkProvider {...clerkProxy}>
          <FavoritesProvider>{children}</FavoritesProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
