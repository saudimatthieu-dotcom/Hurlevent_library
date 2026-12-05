import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Layout from "@/components/Layout";
import { themeProps, type ThemeChoice } from "@/utils/theme";

// The fonts and colours now live in utils/theme.ts: the booksellers choose them in Sanity.
// Each page sends that choice in its props (getServerSideProps → getTheme).
// A page without it (404) gets the default: olive and plum, EB Garamond
export default function App({ Component, pageProps }: AppProps<{ theme?: ThemeChoice }>) {
  return (
    <div {...themeProps(pageProps.theme)}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
