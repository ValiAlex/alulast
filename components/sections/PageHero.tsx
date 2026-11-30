import Image from 'next/image';
import { RichText } from '@/components/ui/RichText';
import styles from './PageHero.module.css';

type Props = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  /** Background photo. Without one, the hero is a plain light panel. */
  image?: string;
};

export function PageHero({ title, subtitle, eyebrow, image }: Props) {
  return (
    <section className={styles.hero} data-variant={image ? 'image' : 'plain'}>
      {image && <Image src={image} alt="" fill priority sizes="100vw" className={styles.image} />}
      <div className={`container ${styles.content}`}>
        <div>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.title}>
            <RichText text={title} />
          </h1>
        </div>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}
