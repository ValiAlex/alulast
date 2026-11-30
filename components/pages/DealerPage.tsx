import { Form } from '@/components/forms/Form';
import { PageHero } from '@/components/sections/PageHero';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import styles from './DealerPage.module.css';

export function DealerPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <PageHero title={t.dealer.title} subtitle={t.dealer.subtitle} image="/images/heroes/become-a-dealer.jpg" />

      <section className="container-narrow section">
        <header className={styles.header}>
          <h2 className="title">
            <strong>{t.dealer.formTitle}</strong>
          </h2>
          <p className={styles.subtitle}>{t.dealer.formSubtitle}</p>
        </header>
        <Form
          kind="dealer"
          locale={locale}
          t={t.forms}
          labels={t.forms.dealer}
          submitLabel={t.forms.dealer.submit}
          hidden={{ page: t.nav.dealer }}
        />
      </section>
    </>
  );
}
