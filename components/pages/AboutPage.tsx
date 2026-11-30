import Image from 'next/image';
import { DealerCta } from '@/components/sections/DealerCta';
import { PageHero } from '@/components/sections/PageHero';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import styles from './AboutPage.module.css';

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const features = [
    { ...t.factory, image: '/images/about/factory.jpg' },
    { ...t.team, image: '/images/about/team.jpg' },
  ];

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} image="/images/heroes/about.jpg" />

      <div className="container section">
        <Image
          src="/images/about/expert.jpg"
          alt={t.expertAlt}
          width={1603}
          height={1069}
          sizes="(max-width: 1440px) 100vw, 1296px"
          className={styles.wide}
        />
      </div>

      <section className={`container-narrow ${styles.generation}`}>
        <h2 className="title title-center">
          <RichText text={t.generation.title} />
        </h2>
        <p>{t.generation.text}</p>
      </section>

      <div className={`container section ${styles.features}`}>
        {features.map((feature) => (
          <section key={feature.image} className={styles.feature}>
            <Image
              src={feature.image}
              alt={feature.imageAlt}
              width={575}
              height={474}
              sizes="(max-width: 800px) 100vw, 50vw"
              className={styles.featureImage}
            />
            <div className={styles.featureText}>
              <h2 className="title">
                <RichText text={feature.title} />
              </h2>
              <p>{feature.text}</p>
            </div>
          </section>
        ))}
      </div>

      <DealerCta locale={locale} />
    </>
  );
}
