import Image from 'next/image';
import { DealerCta } from '@/components/sections/DealerCta';
import { PageHero } from '@/components/sections/PageHero';
import { getDictionary } from '@/content/dictionaries';
import { documents } from '@/content/downloads';
import type { Locale } from '@/lib/i18n';
import styles from './DownloadsPage.module.css';

export function DownloadsPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).downloads;

  return (
    <>
      <PageHero title={t.title} />

      <section className="container-narrow section">
        <ul className={styles.grid}>
          {documents.map((doc) => {
            const item = t.items[doc.id];
            return (
              <li key={doc.id} className={styles.card}>
                <Image src={doc.image} alt="" width={402} height={383} sizes="(max-width: 700px) 100vw, 33vw" />
                <h2 className={styles.title}>{item.title}</h2>
                <a href={doc.file[locale]} className={styles.link} download>
                  {item.action}
                  <span className="visually-hidden"> — {item.title} (PDF)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <DealerCta locale={locale} />
    </>
  );
}
