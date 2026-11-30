import Image from 'next/image';
import Link from 'next/link';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { LinkedInIcon } from '@/components/ui/icons';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import { href, type Locale, type RouteKey } from '@/lib/i18n';
import { site } from '@/lib/site';
import styles from './SiteFooter.module.css';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const link = (route: RouteKey & keyof typeof t.footer.links) => (
    <li key={route}>
      <Link href={href(route, locale)}>{t.footer.links[route]}</Link>
    </li>
  );

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.contact}>
          <h2 className={`title ${styles.title}`}>
            <RichText text={t.footer.reachUs} />
          </h2>
          <address className={styles.address}>
            <p>{site.address.display}</p>
            <p>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </address>
          <ul className={styles.legal}>{(['cookies', 'privacy', 'warranty'] as const).map(link)}</ul>
          <a
            href={site.linkedin}
            className={styles.social}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.footer.linkedin}
          >
            <LinkedInIcon width={22} height={22} />
          </a>
        </div>

        <div className={styles.side}>
          <NewsletterForm locale={locale} labels={t.newsletter} />
          <nav className={styles.menus} aria-label={t.footer.company}>
            <div>
              <h2 className={styles.menuTitle}>{t.footer.company}</h2>
              <ul className={styles.menu}>{(['about', 'dealer', 'careers', 'contact'] as const).map(link)}</ul>
            </div>
            <div>
              <h2 className={styles.menuTitle}>{t.footer.service}</h2>
              <ul className={styles.menu}>{(['retailers', 'downloads'] as const).map(link)}</ul>
            </div>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className={styles.canada}>
            <Image src="/images/brand/canada.svg" alt="" width={40} height={40} />
            <em>{t.footer.madeInCanada}</em>
          </p>
        </div>
      </div>
    </footer>
  );
}
