/**
 * Authentic retail product apothecary catalog stocked at Aastha Salon (Shangrila Arcade)
 * Prices and items reflect the salon's verified Google Business Profile listing.
 */
export const productCategories = [
  { id: 'all', label: 'All Formulas' },
  { id: 'shampoo', label: 'Shampoos' },
  { id: 'serum', label: 'Serums & Oils' },
  { id: 'mask', label: 'Conditioners & Masks' },
  { id: 'styling', label: 'Styling' },
  { id: 'skin', label: 'Skeyndor & Jeannot Skin' },
];

export const apothecaryProducts = [
  // Olaplex
  { id: 'olaplex-4', name: 'Olaplex No. 4 Bond Maintenance Shampoo', brand: 'Olaplex', category: 'shampoo', price: 2950, tag: 'Bond Repair', goal: 'blonde' },
  { id: 'olaplex-5', name: 'Olaplex No. 5 Bond Maintenance Conditioner', brand: 'Olaplex', category: 'mask', price: 2950, tag: 'Strength Seal', goal: 'blonde' },
  { id: 'olaplex-7', name: 'Olaplex No. 7 Bonding Oil', brand: 'Olaplex', category: 'serum', price: 2950, tag: 'Heat Shield', goal: 'frizz' },

  // Biotop
  { id: 'biotop-007-serum', name: 'Biotop 007 Keratin Serum', brand: 'Biotop', category: 'serum', price: 3150, tag: 'Keratin Luxe', goal: 'frizz' },
  { id: 'biotop-repair-oil', name: 'Biotop Repair Oil Serum', brand: 'Biotop', category: 'serum', price: 2250, tag: 'Silk Gloss', goal: 'frizz' },
  { id: 'biotop-911-cond', name: 'Biotop 911 Quinoa Conditioner', brand: 'Biotop', category: 'mask', price: 1980, tag: 'Deep Repair', goal: 'blonde' },
  { id: 'biotop-007-cond', name: 'Biotop 007 Keratin Conditioner', brand: 'Biotop', category: 'mask', price: 1980, tag: 'Smooth Lock', goal: 'frizz' },

  // Nashi Argan
  { id: 'nashi-shampoo', name: 'Nashi Argan Shampoo (200ml)', brand: 'Nashi Argan', category: 'shampoo', price: 1450, tag: 'Argan Silk', goal: 'frizz' },
  { id: 'nashi-oil', name: 'Nashi Argan Oil (300ml)', brand: 'Nashi Argan', category: 'serum', price: 1250, tag: 'Best Value', goal: 'frizz' },
  { id: 'nashi-mask', name: 'Nashi Argan Instant Hydrating Mask', brand: 'Nashi Argan', category: 'mask', price: 1600, tag: 'No-Rinse Care', goal: 'blonde' },

  // L'Oréal Professionnel
  { id: 'loreal-vitamino-sh', name: 'Vitamino Color Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 695, tag: 'Color Lock', goal: 'blonde' },
  { id: 'loreal-vitamino-mask', name: 'Vitamino Color Masque', brand: "L'Oréal Pro", category: 'mask', price: 860, tag: 'Radiant Hue', goal: 'blonde' },
  { id: 'loreal-silver-sh', name: 'Silver Neutralising Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 695, tag: 'Anti-Brass', goal: 'blonde' },
  { id: 'loreal-liss-sh', name: 'Liss Unlimited Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 695, tag: 'Humidity Def.', goal: 'frizz' },
  { id: 'loreal-inforcer-sh', name: 'Inforcer Strengthening Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 695, tag: 'Anti-Break', goal: 'volume' },
  { id: 'loreal-xtenso-sh', name: 'X-Tenso Care Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 980, tag: 'Post-Smooth', goal: 'frizz' },
  { id: 'loreal-xtenso-serum', name: 'X-Tenso Care Serum', brand: "L'Oréal Pro", category: 'serum', price: 630, tag: 'Daily Polish', goal: 'frizz' },
  { id: 'loreal-mythic', name: 'Mythic Oil Nourishing Shampoo', brand: "L'Oréal Pro", category: 'shampoo', price: 990, tag: 'Salon Icon', goal: 'volume' },
  { id: 'loreal-superdust', name: 'L’Oréal Super Dust Volume Powder', brand: "L'Oréal Pro", category: 'styling', price: 1200, tag: 'Instant Lift', goal: 'volume' },
  { id: 'loreal-web', name: 'L’Oréal Web Sculpting Paste', brand: "L'Oréal Pro", category: 'styling', price: 800, tag: 'Flexible Hold', goal: 'volume' },

  // Styling
  { id: 'osis-glow', name: 'OSiS+ Glow Anti-Frizz Shine Serum', brand: 'Schwarzkopf OSiS+', category: 'styling', price: 1500, tag: 'Glass Shine', goal: 'frizz' },
  { id: 'osis-thrill', name: 'OSiS+ Thrill Elastic Fibre Gum', brand: 'Schwarzkopf OSiS+', category: 'styling', price: 1300, tag: 'Texture Grip', goal: 'volume' },
  { id: 'strong-gel', name: 'Strong Hold Styling Gel', brand: 'Pro Styling', category: 'styling', price: 700, tag: 'Clean Hold', goal: 'volume' },
  { id: 'constructor', name: 'Constructor Thermo-Active Spray', brand: 'Pro Styling', category: 'styling', price: 630, tag: 'Heat Shape', goal: 'volume' },
  { id: 'matte-clay', name: 'Texturising Matte Clay', brand: 'Pro Styling', category: 'styling', price: 630, tag: 'Natural Matte', goal: 'volume' },

  // Skin Care — Skeyndor & Jeannot (selected signature formulas)
  { id: 'skeyndor-spf50', name: 'Skeyndor SPF 50+ Dry Touch UVA', brand: 'Skeyndor', category: 'skin', price: 3340, tag: 'Sun Defence', goal: 'skin' },
  { id: 'skeyndor-aquatherm', name: 'Skeyndor Aquatherm Re-Balancing Cream', brand: 'Skeyndor', category: 'skin', price: 2680, tag: 'Sensitive Skin', goal: 'skin' },
  { id: 'skeyndor-men-detox', name: 'Skeyndor Men Daily Detox Face Wash', brand: 'Skeyndor', category: 'skin', price: 1740, tag: 'Men Ritual', goal: 'skin' },
  { id: 'jeannot-brilliance-serum', name: 'Jeannot Brilliance White Revitalizing Serum', brand: 'Jeannot', category: 'skin', price: 2150, tag: 'Luminosity', goal: 'skin' },
  { id: 'jeannot-collagen-serum', name: 'Jeannot Infinite Youth Pro-Collagen Serum', brand: 'Jeannot', category: 'skin', price: 1860, tag: 'Pro-Collagen', goal: 'skin' },
  { id: 'jeannot-hydra-serum', name: 'Jeannot Hydra Boost Intense Serum', brand: 'Jeannot', category: 'skin', price: 1840, tag: 'Deep Hydra', goal: 'skin' },
  { id: 'jeannot-triple-peel', name: 'Jeannot Derma Clean Triple Concentrate Peel', brand: 'Jeannot', category: 'skin', price: 1820, tag: 'Refining', goal: 'skin' },
  { id: 'jeannot-men-serum', name: 'Jeannot Hydra Boost Urban Men Serum', brand: 'Jeannot', category: 'skin', price: 1699, tag: 'Energising', goal: 'skin' },
  { id: 'jeannot-shine-serum', name: 'Jeannot Shine Control Pore Refining Serum', brand: 'Jeannot', category: 'skin', price: 1770, tag: 'Pore Refine', goal: 'skin' },
  { id: 'jeannot-eye-contour', name: 'Jeannot Instant Glow Bright Eye Contour', brand: 'Jeannot', category: 'skin', price: 1460, tag: 'Eye Bright', goal: 'skin' },
  { id: 'jeannot-spf50-emulsion', name: 'Jeannot Shine Dry Touch SPF 50 Emulsion', brand: 'Jeannot', category: 'skin', price: 1450, tag: 'High UV', goal: 'skin' },
  { id: 'jeannot-glow-cream', name: 'Jeannot Instant Glow Cream SPF 20', brand: 'Jeannot', category: 'skin', price: 1270, tag: 'Daily Glow', goal: 'skin' },
  { id: 'jeannot-glow-tonic', name: 'Jeannot Derma Clean Radiance Glow Tonic', brand: 'Jeannot', category: 'skin', price: 1310, tag: 'Glow Tonic', goal: 'skin' },
  { id: 'jeannot-calming-mist', name: 'Jeannot Anti-Pollution Calming Mist', brand: 'Jeannot', category: 'skin', price: 1100, tag: 'City Shield', goal: 'skin' },
];

export const ritualQuizGoals = [
  {
    id: 'frizz',
    shortLabel: 'Frizz & Bluetox',
    title: 'Frizz Control & Bluetox Care',
    subtitle: 'Glass-like smoothness in Ahmedabad humidity',
    ids: ['nashi-shampoo', 'biotop-007-serum', 'osis-glow'],
  },
  {
    id: 'blonde',
    shortLabel: 'Blonde & Colour',
    title: 'Blonde & Balayage Protection',
    subtitle: 'Keep colour bright, toned & deeply repaired',
    ids: ['olaplex-4', 'loreal-silver-sh', 'olaplex-7'],
  },
  {
    id: 'volume',
    shortLabel: 'Volume & Style',
    title: 'Volume, Texture & Grooming',
    subtitle: 'Effortless daily lift & flexible matte hold',
    ids: ['loreal-inforcer-sh', 'loreal-superdust', 'matte-clay'],
  },
  {
    id: 'skin',
    shortLabel: 'Skin Glow',
    title: 'Radiant Glass Skin Trio',
    subtitle: 'European clinical hydration & high-UV defence',
    ids: ['jeannot-glow-tonic', 'jeannot-hydra-serum', 'skeyndor-spf50'],
  },
];
