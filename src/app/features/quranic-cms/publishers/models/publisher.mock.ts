import { Publisher } from './module.models';

export const MOCK_PUBLISHERS: Publisher[] = [
  {
    publisher_id: 1,
    name_ar: 'دار السلام',
    name_en: 'Dar Al-Salam',
    country: 'Saudi Arabia',
    website: 'https://dar-alsalam.com',
    icon_url: 'https://example.com/logo1.png',
    foundation_year: 1988,
    address: 'Riyadh',
    is_verified: true,
    contact_email: 'contact@dar-alsalam.com',
    description: 'Islamic publishing house specializing in Quranic studies',
  },
  {
    publisher_id: 2,
    name_ar: 'دار المعرفة',
    name_en: "Dar Al-Ma'arifa",
    country: 'Lebanon',
    website: 'https://maarifa.com',
    icon_url: 'https://example.com/logo2.png',
    foundation_year: 1975,
    address: 'Beirut',
    is_verified: false,
    contact_email: 'info@maarifa.com',
    description: 'Publisher of classical Islamic books',
  },
];
