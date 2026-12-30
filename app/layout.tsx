import type { Metadata, Viewport } from "next";
import "./site.css";
import "./fit.css";

// Netlify sets URL while it builds, and Vercel sets its own. Link previews need the full address.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const address = process.env.URL || (vercel ? `https://${vercel}` : "http://localhost:3000");
const about = "Benny makes software, posters and music in Nairobi, Kenya.";

export const metadata: Metadata = {
  metadataBase: new URL(address),
  title: "Benny",
  description: about,
  alternates: { canonical: "/" },
  openGraph: { title: "Benny", description: about, url: "/", type: "website", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image", title: "Benny", description: about, images: ["/share.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0c0c0d" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/anybody.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
