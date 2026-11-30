'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/icons';
import styles from './Carousel.module.css';

type Slide = { src: string; alt: string; width: number; height: number };

type Props = {
  slides: Slide[];
  labels: { previous: string; next: string };
};

/** Horizontally scrolling gallery: native scroll-snap, with buttons for mouse users. */
export function Carousel({ slides, labels }: Props) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.querySelector('li');
    el.scrollBy({ left: direction * (slide?.clientWidth ?? el.clientWidth), behavior: 'smooth' });
  };

  return (
    <div className={styles.carousel}>
      <ul ref={track} className={styles.track}>
        {slides.map((slide) => (
          <li key={slide.src} className={styles.slide}>
            <Image
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              sizes="(max-width: 700px) 85vw, 60vw"
              className={styles.image}
            />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <button type="button" onClick={() => scroll(-1)} aria-label={labels.previous}>
          <ArrowLeftIcon width={24} height={24} />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={labels.next}>
          <ArrowRightIcon width={24} height={24} />
        </button>
      </div>
    </div>
  );
}
