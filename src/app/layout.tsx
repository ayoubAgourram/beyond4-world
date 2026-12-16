import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Beyond4 | Four lives. Endless horizons.", template: "%s | Beyond4" },
  description: "A family adventure and travel media brand. Discover Beyond4's provisional overland expedition across Africa.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  robots: process.env.NEXT_PUBLIC_ENVIRONMENT === "production" ? undefined : { index: false, follow: false },
  icons: { icon: "/branding/favicon.svg" },
  openGraph: { type: "website", siteName: "Beyond4", title: "Beyond4", images: ["/images/hero-expedition.webp"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
