import Image from 'next/image';
import Link from 'next/link';
import { Carousel } from '@/components/sections/Carousel';
import { ButtonLink } from '@/components/ui/Button';
import { RichText } from '@/components/ui/RichText';
import { getDictionary } from '@/content/dictionaries';
import { href, type Locale } from '@/lib/i18n';
import styles from './HomePage.module.css';

const inspirations = [
  { src: '/images/home/inspiration-1.jpg', width: 1639, height: 924 },
  { src: '/images/home/inspiration-2.jpg', width: 524, height: 555 },
  { src: '/images/home/inspiration-3.jpg', width: 1639, height: 924 },
  { src: '/images/home/inspiration-4.jpg', width: 1000, height: 1000 },
];

const upcoming = ['SL400', 'SL300', 'SL100'];

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;

  return (
    <>
      <section className={`container ${styles.intro}`}>
        <h1 className={`title ${styles.headline}`}>
          <RichText text={t.title} />
        </h1>
        <p className={styles.lead}>{t.intro}</p>
      </section>

      <div className="container">
        <div className={styles.hero}>
          <Image src="/images/home/hero.jpg" alt={t.heroAlt} fill priority sizes="(max-width: 1440px) 100vw, 1296px" />
        </div>
      </div>

      <section className={`container section ${styles.crafted}`}>
        <div className={styles.craftedText}>
          <h2 className={`title ${styles.craftedTitle}`}>
            <RichText text={t.crafted.title} />
          </h2>
          <p>{t.crafted.text}</p>
          <ButtonLink href={href('about', locale)}>{t.crafted.cta}</ButtonLink>
        </div>
        <Image
          src="/images/home/crafted-by-experts.png"
          alt={t.crafted.imageAlt}
          width={965}
          height={971}
          sizes="(max-width: 800px) 100vw, 45vw"
          className={styles.craftedImage}
        />
      </section>

      <section className="container" aria-labelledby="products-title">
        <h2 id="products-title" className="title title-center">
          <RichText text={t.products.title} />
        </h2>
        <ul className={styles.products}>
          <li>
            <Link href={href('sl550', locale)} className={`${styles.product} ${styles.productAvailable}`}>
              <h3 className={styles.productName}>SL550</h3>
              <Image
                src="/images/products/sl550.png"
                alt=""
                width={812}
                height={522}
                sizes="(max-width: 700px) 100vw, 50vw"
                className={styles.productImage}
              />
              <span className="visually-hidden">{t.products.discover}</span>
            </Link>
          </li>
          {upcoming.map((name) => (
            <li key={name} className={styles.product}>
              <h3 className={styles.productName}>{name}</h3>
              <Image
                src={`/images/products/coming-soon-${locale}.png`}
                alt={t.products.comingSoon}
                width={812}
                height={522}
                sizes="(max-width: 700px) 100vw, 50vw"
                className={styles.productImage}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="inspirations-title">
        <h2 id="inspirations-title" className={`title ${styles.inspirationsTitle}`}>
          <RichText text={t.inspirations.title} />
        </h2>
        <Carousel
          slides={inspirations.map((s, i) => ({ ...s, alt: t.inspirations.alts[i] }))}
          labels={t.inspirations}
        />
      </section>
    </>
  );
}
