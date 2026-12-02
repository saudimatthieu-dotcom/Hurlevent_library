import Image from "next/image";
import styles from "@/styles/Booksellers.module.css";
import type { Bookseller } from "@/types/Bookseller";
import { localize, useTranslation } from "@/utils/i18n";

type BooksellersProps = {
  booksellers: Bookseller[];
};

export default function Booksellers({ booksellers }: BooksellersProps) {
  const { t, locale } = useTranslation();

  // Nothing published in the Studio yet: no empty section on the page
  if (booksellers.length === 0) {
    return null;
  }

  return (
    <section className={styles.booksellers}>
      <h2 className={styles.title}>{t.booksellers.title}</h2>
      <ul className={styles.list}>
        {booksellers.map((bookseller) => {
          const role = localize(bookseller.role, locale);
          const bio = localize(bookseller.bio, locale);
          return (
            <li key={bookseller.id} className={styles.card}>
              {bookseller.photoUrl && (
                <div className={styles.photoWrapper}>
                  <Image
                    src={bookseller.photoUrl}
                    alt={t.booksellers.photoAlt(bookseller.name)}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className={styles.photo}
                  />
                </div>
              )}
              <h3>{bookseller.name}</h3>
              {role && <p className={styles.role}>{role}</p>}
              {bio && <p className={styles.bio}>{bio}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
