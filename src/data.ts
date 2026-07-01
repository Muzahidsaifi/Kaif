import { Property, Service, WhyUsItem } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Ganges View Estates',
    price: '₹1.85 Crore',
    location: 'Riverfront Drive, Garhmukteshwar',
    beds: 4,
    baths: 5,
    area: '4,200 sq.ft.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: true,
    tag: 'Riverside Luxury'
  },
  {
    id: 'prop-2',
    title: 'Kaif Royal Manor',
    price: '₹2.40 Crore',
    location: 'VIP Enclave, Garhmukteshwar',
    beds: 5,
    baths: 6,
    area: '5,500 sq.ft.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: true,
    tag: 'Premium Estate'
  },
  {
    id: 'prop-3',
    title: 'Garh Riverfront Retreat',
    price: '₹95 Lakh',
    location: 'Ganga Ghat Road, Garhmukteshwar',
    beds: 3,
    baths: 3,
    area: '2,800 sq.ft.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: false,
    tag: 'New Launch'
  },
  {
    id: 'prop-4',
    title: 'Ganga Heights Residency',
    price: '₹1.20 Crore',
    location: 'Main Highway Sector, Garhmukteshwar',
    beds: 3,
    baths: 3,
    area: '3,100 sq.ft.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: true,
    tag: 'Exclusive Penthouse'
  },
  {
    id: 'prop-5',
    title: 'Garh Golden Farms & Resort',
    price: '₹3.10 Crore',
    location: 'Farmhouse Lane, Garhmukteshwar',
    beds: 6,
    baths: 7,
    area: '8,500 sq.ft.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: true,
    tag: 'Ultra Luxury Farmhouse'
  },
  {
    id: 'prop-6',
    title: 'Rao Royal Commercial Plaza',
    price: '₹1.65 Crore',
    location: 'Near Bank of Baroda, Garhmukteshwar',
    beds: 0,
    baths: 4,
    area: '3,800 sq.ft.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    type: 'Buy',
    isFeatured: false,
    tag: 'High ROI Commercial'
  },
  {
    id: 'prop-7',
    title: 'The Palms Golf Executive Villa',
    price: '₹4.50 Lakh / mo',
    location: 'Elite Club Road, Garhmukteshwar',
    beds: 4,
    baths: 4,
    area: '4,600 sq.ft.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    type: 'Rent',
    isFeatured: true,
    tag: 'Premium Rental'
  },
  {
    id: 'prop-8',
    title: 'River Sanctuary Retreat',
    price: '₹1.80 Lakh / mo',
    location: 'Ganga Riverside, Garhmukteshwar',
    beds: 3,
    baths: 3,
    area: '2,900 sq.ft.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    type: 'Rent',
    isFeatured: false,
    tag: 'Serene Living'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'serv-1',
    title: 'Residential Masterpieces',
    iconName: 'Home',
    description: 'Bespoke architectural designs, holy Ganges-facing villas, and super-premium penthouses engineered for generational heritage.'
  },
  {
    id: 'serv-2',
    title: 'Strategic Commercial Plazas',
    iconName: 'Building2',
    description: 'High-visibility corporate assets, modern shopping plazas, and banks, boasting maximum returns and premium architectural prestige.'
  },
  {
    id: 'serv-3',
    title: 'Elite Capital Investments',
    iconName: 'TrendingUp',
    description: 'Custom portfolio advisory, high-growth land acquisition in the thriving Garhmukteshwar corridors with guaranteed legal backing.'
  },
  {
    id: 'serv-4',
    title: 'Pillars of Unwavering Trust',
    iconName: 'ShieldCheck',
    description: 'Over a decade of strict transparency, fully verified titles, direct institutional liaison, and elite executive guidance.'
  }
];

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    id: 'why-1',
    title: 'Uncompromising Trust',
    iconName: 'Shield',
    description: 'Transparent dealings with 100% legally audited titles and direct registration, ensuring absolute peace of mind.'
  },
  {
    id: 'why-2',
    title: 'Verified Listings Only',
    iconName: 'CheckCircle',
    description: 'Every plot, villa, and farmhouse listed goes through strict physical and legal audit before joining our elite portfolio.'
  },
  {
    id: 'why-3',
    title: 'Exemplary Fast Deals',
    iconName: 'Zap',
    description: 'Streamlined corporate processes, rapid approvals, and direct access to top-tier financial partners for effortless closes.'
  },
  {
    id: 'why-4',
    title: 'Local Mastery & Network',
    iconName: 'MapPin',
    description: 'Deep-rooted connections, unmatched land valuation insights, and first-access privileges in the entire Garhmukteshwar zone.'
  }
];
