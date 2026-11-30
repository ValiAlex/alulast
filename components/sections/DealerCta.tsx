import { ButtonLink } from '@/components/ui/Button';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import { href, type Locale } from '@/lib/i18n';
import styles from './DealerCta.module.css';

export function DealerCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).dealerCta;

  return (
    <section className="section-dark">
      <div className={`container-narrow ${styles.inner}`}>
        <h2 className={`title ${styles.title}`}>
          <RichText text={t.title} />
        </h2>
        <ButtonLink href={href('dealer', locale)} variant="light" className={styles.button}>
          {t.button}
        </ButtonLink>
      </div>
    </section>
  );
}
