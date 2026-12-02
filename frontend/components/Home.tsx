import Hero from "@/components/Hero";
import Events from "@/components/Events";
import Picks from "@/components/Picks";
import About from "@/components/About";
import Booksellers from "@/components/Booksellers";
import PracticalInfo from "@/components/PracticalInfo";
import type { ShopEvent } from "@/types/ShopEvent";
import type { Pick } from "@/types/Book";
import type { Bookseller } from "@/types/Bookseller";
import type { SiteSettings } from "@/types/SiteSettings";

type HomeProps = {
  events: ShopEvent[];
  picks: Pick[];
  booksellers: Bookseller[];
  settings: SiteSettings;
};

export default function Home({ events, picks, booksellers, settings }: HomeProps) {
  return (
    <>
      <Hero settings={settings} />
      <Events events={events} />
      <Picks picks={picks} />
      <About text={settings.about} />
      <Booksellers booksellers={booksellers} />
      <PracticalInfo hours={settings.hours} />
    </>
  );
}
