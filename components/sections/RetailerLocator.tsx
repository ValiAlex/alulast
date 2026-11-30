'use client';

import Image from 'next/image';
import type { Map as LeafletMap, Marker } from 'leaflet';
import { useEffect, useRef } from 'react';
import type { Retailer } from '@/content/retailers';
import 'leaflet/dist/leaflet.css';
import styles from './RetailerLocator.module.css';

type Props = {
  retailers: Retailer[];
  labels: { mapLabel: string; directions: string; showOnMap: string };
};

const directionsUrl = (r: Retailer) => `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;

function popup(r: Retailer) {
  const el = document.createElement('div');
  const name = document.createElement('strong');
  name.textContent = r.name;
  el.append(name, document.createElement('br'), r.address);
  return el;
}

export function RetailerLocator({ retailers, labels }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());

  useEffect(() => {
    let cancelled = false;
    const markerMap = markers.current;

    // Leaflet needs `window`, so it is only loaded in the browser.
    import('leaflet').then(({ default: L }) => {
      if (cancelled || !container.current) return;
      const instance = L.map(container.current, { scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(instance);

      const icon = L.icon({
        iconUrl: '/images/retailers/map-pin.png',
        iconSize: [31, 26],
        iconAnchor: [15, 26],
        popupAnchor: [0, -24],
      });
      for (const r of retailers) {
        const marker = L.marker([r.lat, r.lng], { icon, title: r.name, alt: r.name }).addTo(instance);
        marker.bindPopup(popup(r));
        markerMap.set(r.id, marker);
      }
      instance.fitBounds(L.latLngBounds(retailers.map((r) => [r.lat, r.lng])), { padding: [48, 48] });
      map.current = instance;
    });

    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      markerMap.clear();
    };
  }, [retailers]);

  const showOnMap = (r: Retailer) => {
    map.current?.flyTo([r.lat, r.lng], 13);
    markers.current.get(r.id)?.openPopup();
    container.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className={styles.locator}>
      <div ref={container} className={styles.map} role="region" aria-label={labels.mapLabel} />
      <ul className={styles.list}>
        {retailers.map((r) => (
          <li key={r.id} className={styles.card}>
            <Image src={r.logo.src} alt={r.name} width={r.logo.width} height={r.logo.height} className={styles.logo} />
            <address className={styles.address}>{r.address}</address>
            <div className={styles.actions}>
              <button type="button" onClick={() => showOnMap(r)}>
                {labels.showOnMap}
              </button>
              <a href={directionsUrl(r)} target="_blank" rel="noopener noreferrer">
                {labels.directions}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
