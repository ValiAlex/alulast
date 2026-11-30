import { ApplySection } from '@/components/sections/ApplySection';
import { PageHero } from '@/components/sections/PageHero';
import { getDictionary } from '@/content/dictionaries';
import type { Job } from '@/content/jobs';
import type { Locale } from '@/lib/i18n';
import styles from './JobPage.module.css';

export function JobPage({ job, locale }: { job: Job; locale: Locale }) {
  const t = getDictionary(locale).careers;
  const title = job.title[locale];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={title} image="/images/heroes/careers.jpg" />

      <div className={`container section ${styles.columns}`}>
        <section>
          <h2 className={styles.heading}>{t.job.description}</h2>
          <List items={job.description[locale]} />
        </section>
        <div className={styles.stack}>
          <section>
            <h2 className={styles.heading}>{t.job.skills}</h2>
            <List items={job.skills[locale]} />
          </section>
          <section>
            <h2 className={styles.heading}>{t.job.experience}</h2>
            <List items={job.experience[locale]} />
          </section>
        </div>
      </div>

      <ApplySection locale={locale} position={title} />
    </>
  );
}

const List = ({ items }: { items: readonly string[] }) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
