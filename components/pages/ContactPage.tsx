import Image from 'next/image';
import type { ReactNode } from 'react';
import { Form } from '@/components/forms/Form';
import { PageHero } from '@/components/sections/PageHero';
import { RetailerLocator } from '@/components/sections/RetailerLocator';
import { RichText } from '@/components/ui/RichText';
import { Tabs } from '@/components/ui/Tabs';
import { getDictionary } from '@/content/dictionaries';
import { retailers } from '@/content/retailers';
import type { Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import styles from './ContactPage.module.css';

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contact;
  const f = t.forms;

  const panel = (title: string, form: ReactNode) => (
    <section className="container-narrow section">
      <h2 className={`title title-center ${styles.formTitle}`}>
        <strong>{title}</strong>
      </h2>
      {form}
    </section>
  );

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} image="/images/heroes/contact.jpg" />

      <section className={`container-narrow section ${styles.factory}`}>
        <div>
          <h2 className={`title ${styles.factoryTitle}`}>
            <strong>{c.factory}</strong>
          </h2>
          <address className={styles.details}>
            <p>{site.address.display}</p>
            <p>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </address>
        </div>
        <Image
          src="/images/contact/factory.jpg"
          alt={c.factoryAlt}
          width={575}
          height={474}
          sizes="(max-width: 800px) 100vw, 40vw"
          className={styles.factoryImage}
        />
      </section>

      <Tabs
        label={c.tabsLabel}
        tabs={[
          {
            id: 'careers',
            label: c.tabs.careers.label,
            content: panel(
              c.tabs.careers.title,
              <Form
                kind="application"
                locale={locale}
                t={f}
                labels={{ ...f.application, position: f.application.desiredPosition }}
                placeholders={{ message: f.application.spontaneousPlaceholder }}
                hidden={{ page: `${c.tabs.careers.title} (${t.nav.contact})` }}
                submitLabel={f.application.submit}
              />,
            ),
          },
          {
            id: 'general',
            label: c.tabs.general.label,
            content: panel(
              c.tabs.general.title,
              <Form
                kind="contact"
                locale={locale}
                t={f}
                labels={f.contact}
                placeholders={{ message: f.contact.generalPlaceholder }}
                hidden={{ topic: 'general', page: t.nav.contact }}
                submitLabel={f.contact.generalSubmit}
              />,
            ),
          },
          {
            id: 'sales',
            label: c.tabs.sales.label,
            content: panel(
              c.tabs.sales.title,
              <Form
                kind="contact"
                locale={locale}
                t={f}
                labels={f.contact}
                placeholders={{ message: f.contact.salesPlaceholder }}
                hidden={{ topic: 'sales', page: t.nav.contact }}
                submitLabel={f.contact.salesSubmit}
              />,
            ),
          },
        ]}
      />

      <section className="container section" aria-labelledby="retailers-title">
        <h2 id="retailers-title" className={`title title-center ${styles.formTitle}`}>
          <RichText text={c.retailers} />
        </h2>
        <RetailerLocator retailers={retailers} labels={t.retailers} />
      </section>
    </>
  );
}
