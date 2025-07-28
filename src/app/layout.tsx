import ClientCookiesProvider from "@/components/ClientCookiesProvider";
import { ScreenProvider } from "@/contexts/ScreenContext";
import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "CoreProxy | High Quality Residential, Affordable Pricings",
  description:
    "130M+ IPs across 195+ Countries with 6 different types of proxies to cover all your needs. Scrape away without restrictions.",
  openGraph: {
    title: "CoreProxy | High Quality Residential, Affordable Pricings",
    description:
      "130M+ IPs across 195+ Countries with 6 different types of proxies to cover all your needs. Scrape away without restrictions.",
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    heleket: "b1cbf74b",
  },
};

export const viewport: Viewport = {
  themeColor: "#0052F2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <ClientCookiesProvider>
            <ScreenProvider>{children}</ScreenProvider>
          </ClientCookiesProvider>
        </Suspense>
      </body>
    </html>
  );
}
