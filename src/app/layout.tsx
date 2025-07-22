import ClientCookiesProvider from "@/components/ClientCookiesProvider";
import { ScreenProvider } from "@/contexts/ScreenContext";
import "@/styles/globals.css";
import { Suspense } from "react";

export const metadata = {
  title: "CoreProxy | High Quality Residential, Affordable Pricings",
  description:
    "130M+ IPs across 195+ Countries with 6 different types of proxies to cover all your needs. Scrape away without restrictions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>CoreProxy | High Quality Residential, Affordable Pricings</title>
        <meta
          name="description"
          content="130M+ IPs across 195+ Countries with 6 different types of proxies to cover all your needs. Scrape away without restrictions."
        />
        <meta
          property="og:title"
          content="CoreProxy | High Quality Residential, Affordable Pricings"
        />
        <meta
          property="og:description"
          content="130M+ IPs across 195+ Countries with 6 different types of proxies to cover all your needs. Scrape away without restrictions."
        />
        <meta name="heleket" content="b1cbf74b" />
        <meta name="theme-color" content="#0052F2" />
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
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
