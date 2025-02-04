import Head from "next/head";
import { ScreenProvider } from "../contexts/ScreenContext";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);

  return (
    <main>
      <Head>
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
        <meta name="theme-color" content="#0052F2" />
      </Head>
      <ScreenProvider>{getLayout(<Component {...pageProps} />)}</ScreenProvider>
    </main>
  );
}
