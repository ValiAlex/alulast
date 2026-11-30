import Link from 'next/link';
import { ApplySection } from '@/components/sections/ApplySection';
import { PageHero } from '@/components/sections/PageHero';
import { BenefitIcon, PlusIcon } from '@/components/ui/icons';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import { jobs } from '@/content/jobs';
import type { Locale } from '@/lib/i18n';
import { jobPaths } from '@/lib/pages';
import styles from './CareersPage.module.css';

export function CareersPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).careers;

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} image="/images/heroes/careers.jpg" />

      <section className={`container-narrow section ${styles.intro}`}>
        <h2 className="title">
          <strong>{t.introTitle}</strong>
        </h2>
        <p>{t.intro}</p>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 className="title title-center">
            <RichText text={t.whyTitle} />
          </h2>
          <ul className={styles.benefits}>
            {t.benefits.map((benefit) => (
              <li key={benefit.icon} className={styles.benefit}>
                <BenefitIcon name={benefit.icon} className={styles.icon} />
                <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-narrow section">
        <h2 className="title title-center">
          <RichText text={t.positionsTitle} />
        </h2>
        <ul className={styles.positions}>
          {jobs.map((job) => (
            <li key={job.id}>
              <Link href={jobPaths(job)[locale]} className={styles.position}>
                <h3 className={styles.positionTitle}>{job.title[locale]}</h3>
                <span className={styles.positionType}>{job.type[locale]}</span>
                <PlusIcon width={20} height={20} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ApplySection locale={locale} />
    </>
  );
}
