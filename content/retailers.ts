export type Retailer = {
  id: string;
  name: string;
  address: string;
  logo: { src: string; width: number; height: number };
  lat: number;
  lng: number;
};

const everlastLogo = { src: '/images/retailers/everlast.png', width: 417, height: 87 };

export const retailers: Retailer[] = [
  {
    id: 'everlast-calgary',
    name: 'Everlast',
    address: '5920 30 St SE #6, Calgary, AB T2C 1X8',
    logo: everlastLogo,
    lat: 51.0008934,
    lng: -113.9910499,
  },
  {
    id: 'everlast-etobicoke',
    name: 'Everlast',
    address: '299 Carlingview Drive, Etobicoke, ON M9W 5G3',
    logo: everlastLogo,
    lat: 43.6903047,
    lng: -79.5993408,
  },
  {
    id: 'alumalco-montreal',
    name: 'Alumalco',
    address: '100 Rue Stinson, Montréal, QC H4N 2E7',
    logo: { src: '/images/retailers/alumalco.png', width: 212, height: 74 },
    lat: 45.5199633,
    lng: -73.6621162,
  },
];
