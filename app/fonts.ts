import { Libre_Franklin } from 'next/font/google';
import localFont from 'next/font/local';

export const sofiaPro = localFont({
  src: './fonts/SofiaProLight.woff2',
  weight: '300',
  style: 'normal',
  display: 'swap',
  variable: '--font-sofia',
});

export const libreFranklin = Libre_Franklin({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-franklin',
});
