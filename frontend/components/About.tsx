import styles from "@/styles/About.module.css";
import { localize, useTranslation } from "@/utils/i18n";
import type { LocalizedText } from "@/types/SiteSettings";

type AboutProps = {
  text: LocalizedText | null;
};

export default function About({ text }: AboutProps) {
  const { t, locale } = useTranslation();

  // In the Studio, an empty line separates two paragraphs
  const written = localize(text, locale);
  const paragraphs = written
    ? written.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter((paragraph) => paragraph.length > 0)
    : t.about.paragraphs;

  return (
    <section className={styles.about}>
      <h2 className={styles.title}>{t.about.title}</h2>
      <div className={styles.text}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
