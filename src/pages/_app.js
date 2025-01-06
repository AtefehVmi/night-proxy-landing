import { ScreenProvider } from "../contexts/ScreenContext";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);

  return (
    <main>
      <ScreenProvider>{getLayout(<Component {...pageProps} />)}</ScreenProvider>
    </main>
  );
}
