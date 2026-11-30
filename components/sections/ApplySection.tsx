import { Form } from '@/components/forms/Form';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';
import styles from './ApplySection.module.css';

/** Black "Apply now" band with the job application form. */
export function ApplySection({ locale, position }: { locale: Locale; position?: string }) {
  const t = getDictionary(locale);

  return (
    <section id="apply" className="section-dark section">
      <div className="container-narrow">
        <h2 className={`title title-center ${styles.title}`}>
          <RichText text={t.careers.applyTitle} />
        </h2>
        <Form
          kind="application"
          locale={locale}
          t={t.forms}
          labels={t.forms.application}
          placeholders={{ message: t.forms.application.messagePlaceholder }}
          defaults={position ? { position } : undefined}
          hidden={{ page: position ?? t.careers.title }}
          submitLabel={t.forms.application.submit}
          tone="dark"
        />
      </div>
    </section>
  );
}
