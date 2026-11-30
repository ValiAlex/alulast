import type { ComponentType } from 'react';
import { DealerCta } from '@/components/sections/DealerCta';
import { PageHero } from '@/components/sections/PageHero';
import { getDictionary } from '@/content/dictionaries';
import type { Locale } from '@/lib/i18n';

export type LegalDocument = 'warranty' | 'privacy' | 'cookies';

const heroes: Record<LegalDocument, string> = {
  warranty: '/images/heroes/warranty.jpg',
  privacy: '/images/heroes/privacy-policy.jpg',
  cookies: '/images/heroes/cookie-policy.jpg',
};

type Props = {
  locale: Locale;
  document: LegalDocument;
  /** The document body, an MDX module from content/legal. */
  Content: ComponentType;
};

export function LegalPage({ locale, document, Content }: Props) {
  const title = getDictionary(locale).legal[document];

  return (
    <>
      <PageHero title={title} image={heroes[document]} />
      <article className="container-narrow section">
        <div className="prose">
          <Content />
        </div>
      </article>
      {document === 'warranty' && <DealerCta locale={locale} />}
    </>
  );
}
