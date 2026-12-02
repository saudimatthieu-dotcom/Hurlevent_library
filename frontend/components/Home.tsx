import Hero from "@/components/Hero";
import Events from "@/components/Events";
import Picks from "@/components/Picks";
import About from "@/components/About";
import PracticalInfo from "@/components/PracticalInfo";
import type { ShopEvent } from "@/types/ShopEvent";
import type { Pick } from "@/types/Book";
import type { SiteSettings } from "@/types/SiteSettings";

type HomeProps = {
  events: ShopEvent[];
  picks: Pick[];
  settings: SiteSettings;
};

export default function Home({ events, picks, settings }: HomeProps) {
  return (
    <>
      <Hero settings={settings} />
      <Events events={events} />
      <Picks picks={picks} />
      <About text={settings.about} />
      <PracticalInfo hours={settings.hours} />
    </>
  );
}
