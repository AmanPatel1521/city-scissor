/**
 * Single source of truth for Aastha Salon verified business details
 * Extracted from Google Business Profile: ASTHA UNISEX SALON (આસ્થા યુનિસેક્સ)
 */
export const SALON_INFO = {
  name: 'Aastha Salon',
  legalName: 'Aastha Unisex Salon',
  gujaratiName: 'આસ્થા યુનિસેક્સ',
  tagline: 'Blonde & Balayage Specialist Studio',
  subTagline: 'Step in for the luxury, stay for the glow-up.',
  description:
    'A unique unisex hair & skin sanctuary in Shyamal, Ahmedabad where precision styling, blonde & balayage alchemy, Bluetox & Nanoplastia rituals, and bespoke beard grooming come together under one roof.',
  phoneDisplay: '+91 79842 76239',
  phoneRaw: '+917984276239',
  whatsappNumber: '917984276239',
  email: 'asthaunisexsalon@gmail.com',
  website: 'https://beacons.ai/asthasalon',
  instagramHandle: '@asthaunisexsalon',
  instagramUrl: 'https://www.instagram.com/asthaunisexsalon/',
  beaconsUrl: 'https://beacons.ai/asthasalon',
  facebookUrl: 'https://www.facebook.com/',
  address: {
    line1: 'Shop No. 9, Ground Floor, Shangrila Arcade',
    line2: '100 Feet Anand Nagar Rd, near Shyamal Cross Road',
    locality: 'Jodhpur Village, Ahmedabad, Gujarat 380015',
    short: 'Shangrila Arcade, Anand Nagar Rd, near Shyamal',
    badge: 'Shangrila Arcade • Shyamal • Ahmedabad',
    plusCode: '2G7H+HH Ahmedabad, Gujarat',
  },
  coordinates: {
    lat: '23.0139849',
    lng: '72.5289604',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=23.0139849,72.5289604&hl=en&z=17&output=embed',
  directionsUrl:
    'https://www.google.com/maps/place/ASTHA+UNISEX+SALON/@23.0139849,72.5289604,17z/data=!3m1!4b1!4m6!3m5!1s0x395e85b5efe3bf45:0x10adf644189fa414!8m2!3d23.0139849!4d72.5289604',
  hours: {
    label: 'Mon – Sun: 9:30 AM – 9:00 PM',
    short: 'Open Daily · 9:30 AM – 9 PM',
    openHour: 9.5, // 9:30 AM
    closeHour: 21, // 9:00 PM
  },
  ratings: {
    google: 4.8,
    googleCount: 668,
    justdial: 4.7,
    justdialCount: 726,
    starBreakdown: [
      { stars: 5, count: 610 },
      { stars: 4, count: 23 },
      { stars: 3, count: 4 },
      { stars: 2, count: 4 },
      { stars: 1, count: 27 },
    ],
  },
  popularTimes: [
    { label: '9A', load: 18 },
    { label: '11A', load: 42 },
    { label: '1P', load: 56 },
    { label: '3P', load: 48 },
    { label: '5P', load: 74 },
    { label: '7P', load: 92, peak: true },
    { label: '8P', load: 62 },
  ],
  transitBenchmarks: [
    { from: 'Shyamal Cross Road', time: '2 Mins', dist: '0.5 km' },
    { from: 'Jodhpur / Satellite', time: '5 Mins', dist: '1.8 km' },
    { from: 'Prahlad Nagar', time: '7 Mins', dist: '2.6 km' },
    { from: 'S.G. Highway', time: '10 Mins', dist: '3.9 km' },
    { from: 'C.G. Road', time: '14 Mins', dist: '5.4 km' },
  ],
};

export function isSalonOpenNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const decimal = h + m / 60;
    return decimal >= SALON_INFO.hours.openHour && decimal < SALON_INFO.hours.closeHour;
  } catch {
    return true;
  }
}

export function getSalonLocalTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());
  } catch {
    return '';
  }
}
