import ClientCookiesProvider from "@/components/ClientCookiesProvider";
import { ScreenProvider } from "@/contexts/ScreenContext";
import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import Script from "next/script";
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
            <Script
              id="crisp-widget"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.$crisp=[];window.CRISP_WEBSITE_ID="1a82c043-bcbe-4ec9-b975-4172e5e27828";(function(){d=document;s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);})();`,
              }}
            />
          </ClientCookiesProvider>
        </Suspense>
      </body>
    </html>
  );
}
