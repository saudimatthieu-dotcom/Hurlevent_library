import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { EB_Garamond } from "next/font/google";
import Layout from "@/components/Layout";

// Before: Cormorant Garamond (titles) + Inter (text).
// Now one font for the whole site: EB Garamond, a Garamond drawn for reading, so it stays clear in paragraphs.
// No weight list: it is a variable font, so every weight (400 → 800) comes in one file.
const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"], // italic for the booksellers' notes (BookCard)
  variable: "--font-serif",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    // .variable defines --font-serif (used by the titles' CSS); .className applies the font to everything else
    <div className={`${garamond.variable} ${garamond.className}`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}

