import { PageHero } from '@/components/sections/PageHero';
import { RetailerLocator } from '@/components/sections/RetailerLocator';
import { getDictionary } from '@/content/dictionaries';
import { retailers } from '@/content/retailers';
import type { Locale } from '@/lib/i18n';

export function RetailersPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).retailers;

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="container section">
        <RetailerLocator retailers={retailers} labels={t} />
      </section>
    </>
  );
}
