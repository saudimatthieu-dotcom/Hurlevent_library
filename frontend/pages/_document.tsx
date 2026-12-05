import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  // No lang attribute here: with i18n routing Next.js sets it from the page's locale ("fr" or "en")
  return (
    <Html>
      <Head>
        {/* The shop's logo (public/). favicon.ico holds 16, 32 and 48 px for the browser tab,
            icon.png is the large version, apple-touch-icon.png is used when the site is added to an iPhone home screen */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
