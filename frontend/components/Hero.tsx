import Image from "next/image";
import { useRouter } from "next/router";
import styles from "@/styles/Hero.module.css";
import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "@/utils/openStatus";
import { localize, useTranslation } from "@/utils/i18n";
import type { SiteSettings } from "@/types/SiteSettings";

type HeroProps = {
  settings: SiteSettings;
};

export default function Hero({ settings }: HeroProps) {
  const { t, locale } = useTranslation();
  const router = useRouter();
  const [status, setStatus] = useState<OpenStatus | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date(), settings.hours, t));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [settings.hours, t]);

  // Written in the Studio, or else the default from locales/
  const notice = localize(settings.notice, locale);
  const tagline = localize(settings.tagline, locale) ?? t.hero.tagline;

  return (
    <section className={styles.hero}>
      <Image
        src={settings.heroImageUrl ?? "/images/shop-local-test.jpg"}
        alt={settings.heroImageAlt || t.hero.alt}
        fill
        sizes="100vw"
        priority
        className={styles.photo}
      />
      <div className={styles.content}>
        {notice && <p className={styles.notice}>{notice}</p>}
        <h1 className={styles.title}>{t.hero.title}</h1>
        <p className={styles.tagline}>{tagline}</p>
        {/* Search first, like the library sites: /livres runs the search from ?q=
            action + name="q" keep it working before the JavaScript has loaded */}
        <form
          className={styles.search}
          role="search"
          action={locale === "fr" ? "/livres" : `/${locale}/livres`}
          onSubmit={(event) => {
            event.preventDefault();
            if (query.trim() !== "") {
              router.push({ pathname: "/livres", query: { q: query.trim() } });
            }
          }}
        >
          <input
            type="search"
            name="q"
            className={styles.searchInput}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.books.searchPlaceholder}
            aria-label={t.books.searchLabel}
          />
          <button type="submit" className={styles.searchButton}>
            {t.books.search}
          </button>
        </form>
        <p>238 rue de Belleville · {t.metro}</p>
        {status && (
          <p className={status.isOpen ? styles.open : styles.closed}>
            {status.label}
          </p>
        )}
        <a
          href="https://www.google.com/maps/search/?api=1&query=Librairie+Hurlevent+238+rue+de+Belleville+Paris"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          {t.hero.directions}
        </a>
      </div>
    </section>
  );
}
