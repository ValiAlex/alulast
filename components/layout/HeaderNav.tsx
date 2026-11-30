'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { CloseIcon, MenuIcon } from '@/components/ui/icons';
import { switchLocalePath, type Locale, type LocalizedPaths } from '@/lib/i18n';
import styles from './SiteHeader.module.css';

type NavLink = { href: string; label: string };

type Props = {
  locale: Locale;
  links: NavLink[];
  cta: NavLink;
  /** Page URL pairs, to link to the current page in the other language. */
  pages: LocalizedPaths[];
  labels: { nav: string; open: string; close: string; language: string; switchLanguage: string };
};

export function HeaderNav({ locale, links, cta, pages, labels }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const otherLocale: Locale = locale === 'en' ? 'fr' : 'en';

  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon width={26} height={26} /> : <MenuIcon width={26} height={26} />}
      </button>

      <nav id="site-nav" aria-label={labels.nav} className={styles.nav} data-open={open}>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={styles.link}
                aria-current={pathname?.startsWith(link.href) ? 'page' : undefined}
                onClick={close}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={cta.href} className={styles.cta} onClick={close}>
          {cta.label}
        </Link>
        <a
          href={switchLocalePath(pathname ?? '/', otherLocale, pages)}
          hrefLang={otherLocale === 'fr' ? 'fr-CA' : 'en-CA'}
          lang={otherLocale}
          className={styles.language}
          aria-label={labels.switchLanguage}
        >
          {labels.language}
        </a>
      </nav>
    </>
  );
}
