import Image from 'next/image';
import Link from 'next/link';
import { getDictionary } from '@/content/dictionaries';
import { href, type Locale } from '@/lib/i18n';
import { allPages } from '@/lib/pages';
import { HeaderNav } from './HeaderNav';
import styles from './SiteHeader.module.css';

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href={href('home', locale)} className={styles.logo} aria-label={t.a11y.home}>
          <Image src="/images/brand/logo-black.svg" alt="Alulast" width={190} height={25} priority />
        </Link>
        <HeaderNav
          locale={locale}
          links={[
            { href: href('sl550', locale), label: t.nav.sl550 },
            { href: href('about', locale), label: t.nav.about },
            { href: href('contact', locale), label: t.nav.contact },
          ]}
          cta={{ href: href('dealer', locale), label: t.nav.dealer }}
          pages={allPages}
          labels={{
            nav: t.a11y.mainNav,
            open: t.a11y.openMenu,
            close: t.a11y.closeMenu,
            language: t.nav.language,
            switchLanguage: t.a11y.switchLanguage,
          }}
        />
      </div>
    </header>
  );
}
