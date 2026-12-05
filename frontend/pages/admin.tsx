import Head from "next/head";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";
import { getTheme } from "@/utils/sanity";
import type { ThemeChoice } from "@/utils/theme";

const AdminPanel = dynamic(() => import("@/components/AdminPanel"), { ssr: false });

// Only for the colours and font chosen in Sanity (read by _app.tsx): the panel itself loads in the browser
export const getServerSideProps: GetServerSideProps<{ theme: ThemeChoice }> = async () => ({
  props: { theme: await getTheme() },
});

export default function AdminPage() {
  return (
    <>
      <Head>
        <title>Espace libraire — Librairie hurlevent</title>
        <meta name="robots" content="noindex" />
      </Head>
      <AdminPanel />
    </>
  );
}
