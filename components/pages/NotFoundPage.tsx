import { ButtonLink } from '@/components/ui/Button';
import { getDictionary } from '@/content/dictionaries';
import { href, type Locale } from '@/lib/i18n';
import styles from './NotFoundPage.module.css';

export function NotFoundPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).notFound;

  return (
    <section className={`container section ${styles.notFound}`}>
      <p className={styles.code}>404</p>
      <h1 className="title">{t.title}</h1>
      <p>{t.text}</p>
      <ButtonLink href={href('home', locale)}>{t.back}</ButtonLink>
    </section>
  );
}
