import Image from 'next/image';
import { DealerCta } from '@/components/sections/DealerCta';
import { ChevronDownIcon, DownloadIcon } from '@/components/ui/icons';
import { getDictionary } from '@/content/dictionaries';
import { documents, sl550ConfigurationsPdf } from '@/content/downloads';
import type { Locale } from '@/lib/i18n';
import styles from './Sl550Page.module.css';

const sections = ['overview', 'configurations', 'performance', 'options', 'downloads'] as const;

export function Sl550Page({ locale }: { locale: Locale }) {
  const { sl550: t, downloads } = getDictionary(locale);
  const productDocs = (['techSheet', 'warranty'] as const).map((id) => documents.find((d) => d.id === id)!);

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroMain}>
          <Image
            src="/images/sl550/exterior.png"
            alt={t.exteriorAlt}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 66vw"
          />
          <div className={styles.heroText}>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
        </div>
        <div className={styles.heroProduct}>
          <Image
            src="/images/sl550/product.png"
            alt={t.productAlt}
            width={1500}
            height={1500}
            sizes="(max-width: 800px) 70vw, 30vw"
          />
        </div>
      </section>

      <div className={styles.interior}>
        <Image src="/images/sl550/interior.png" alt={t.interiorAlt} fill sizes="100vw" />
      </div>

      <div className={`container section ${styles.layout}`}>
        <aside className={styles.aside}>
          <p className={styles.name}>{t.title}</p>
          <p className={styles.type}>{t.type}</p>
          <nav aria-label={t.title}>
            <ul className={styles.toc}>
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>{t.nav[id]}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className={styles.content}>
          <section id="overview" aria-label={t.nav.overview}>
            <ul className={styles.features}>
              {t.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className={styles.text}>
              {t.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section id="configurations">
            <h2 className={styles.heading}>{t.nav.configurations}</h2>
            <a href={sl550ConfigurationsPdf} className={styles.configurations} target="_blank" rel="noopener">
              <Image
                src={`/images/sl550/configurations-${locale}.png`}
                alt={t.configurationsAlt}
                width={3757}
                height={4020}
                sizes="(max-width: 800px) 100vw, 50vw"
              />
              <span className="visually-hidden">{t.configurationsLink}</span>
            </a>
          </section>

          <section id="performance">
            <h2 className={styles.heading}>{t.nav.performance}</h2>
            <ul className={styles.bullets}>
              {t.performance.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className={styles.notes}>
              {t.performanceNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </section>

          <section id="options">
            <h2 className={styles.heading}>{t.nav.options}</h2>
            <div className={styles.options}>
              {t.options.map((option) => (
                <div key={option.name} className={styles.option}>
                  <h3 className={styles.optionTitle}>
                    {option.name} – <small>{`${t.colours}${option.custom ? '*' : ''}`}</small>
                  </h3>
                  {option.custom && <p className={styles.custom}>{t.customNote}</p>}
                  <div className={styles.optionBody}>
                    <Image src="/images/sl550/colour-swatches.png" alt={t.swatchesAlt} width={154} height={56} />
                    <Image
                      src={option.image}
                      alt={option.alt}
                      width={400}
                      height={400}
                      sizes="(max-width: 800px) 60vw, 260px"
                      className={styles.optionImage}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="downloads">
            <h2 className={styles.heading}>{t.nav.downloads}</h2>
            {productDocs.map((doc) => (
              <details key={doc.id} className={styles.download}>
                <summary>
                  {downloads.items[doc.id].title}
                  <ChevronDownIcon width={18} height={18} />
                </summary>
                <a href={doc.file[locale]} download>
                  <DownloadIcon width={18} height={18} />
                  {downloads.items[doc.id].action}
                </a>
              </details>
            ))}
          </section>
        </div>
      </div>

      <DealerCta locale={locale} />
    </>
  );
}
