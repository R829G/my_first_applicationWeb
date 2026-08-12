// Central product dataset. In a real deployment this would come from an API
// or headless CMS — kept as a static module here so the catalog runs standalone.
export const CATEGORIES = ['All', 'Headphones', 'Turntables', 'Speakers', 'Accessories'];

export const PRODUCTS = [
  {
    id: 'hp-01',
    name: 'Aerowave ANC-40',
    category: 'Headphones',
    price: 189,
    rating: 4.6,
    tagline: 'Closed-back, adaptive noise cancelling',
    description:
      'A closed-back over-ear headphone tuned for long listening sessions, with adaptive ANC that reads room noise ten times a second and adjusts in real time.',
    image: 'https://picsum.photos/seed/hp01/600/600',
    stock: 14,
  },
  {
    id: 'hp-02',
    name: 'Driftline Open',
    category: 'Headphones',
    price: 249,
    rating: 4.8,
    tagline: 'Open-back reference monitors',
    description:
      'Open-back reference headphones with a wide planar-magnetic driver, built for mixing engineers who need an honest, uncoloured frequency response.',
    image: 'https://picsum.photos/seed/hp02/600/600',
    stock: 6,
  },
  {
    id: 'tt-01',
    name: 'Meridian TT-3',
    category: 'Turntables',
    price: 429,
    rating: 4.7,
    tagline: 'Belt-drive turntable, walnut plinth',
    description:
      'A belt-drive turntable with a solid walnut plinth and isolated sub-platter, designed to keep motor vibration out of the signal path.',
    image: 'https://picsum.photos/seed/tt01/600/600',
    stock: 3,
  },
  {
    id: 'tt-02',
    name: 'Cascade Direct-Drive',
    category: 'Turntables',
    price: 599,
    rating: 4.5,
    tagline: 'DJ-grade direct drive, quartz lock',
    description:
      'Direct-drive turntable with quartz-locked speed control and instant torque, built for scratching and beatmatching without pitch drift.',
    image: 'https://picsum.photos/seed/tt02/600/600',
    stock: 9,
  },
  {
    id: 'sp-01',
    name: 'Basalt Monitor 5',
    category: 'Speakers',
    price: 349,
    rating: 4.4,
    tagline: 'Active nearfield studio monitors (pair)',
    description:
      'A pair of active nearfield monitors with a 5-inch woven-glass woofer, tuned flat from 45Hz to 22kHz for accurate desktop mixing.',
    image: 'https://picsum.photos/seed/sp01/600/600',
    stock: 11,
  },
  {
    id: 'sp-02',
    name: 'Halcyon Bookshelf',
    category: 'Speakers',
    price: 279,
    rating: 4.3,
    tagline: 'Passive bookshelf speakers (pair)',
    description:
      'Passive bookshelf speakers with a warm midrange and a silk-dome tweeter, at home in a small listening room or a turntable setup.',
    image: 'https://picsum.photos/seed/sp02/600/600',
    stock: 8,
  },
  {
    id: 'ac-01',
    name: 'Stylus Care Kit',
    category: 'Accessories',
    price: 29,
    rating: 4.9,
    tagline: 'Brush, fluid, and stylus gauge',
    description:
      'A carbon-fibre brush, anti-static fluid, and a digital stylus force gauge — everything needed to keep a cartridge tracking cleanly.',
    image: 'https://picsum.photos/seed/ac01/600/600',
    stock: 42,
  },
  {
    id: 'ac-02',
    name: 'Isolation Feet (Set of 4)',
    category: 'Accessories',
    price: 39,
    rating: 4.2,
    tagline: 'Sorbothane isolation feet',
    description:
      'Sorbothane isolation feet that decouple a turntable or amplifier from shelf resonance and footstep vibration.',
    image: 'https://picsum.photos/seed/ac02/600/600',
    stock: 25,
  },
  {
    id: 'hp-03',
    name: 'Portside Wireless',
    category: 'Headphones',
    price: 159,
    rating: 4.1,
    tagline: 'Bluetooth 5.3, 38-hour battery',
    description:
      'On-ear wireless headphones with a 38-hour battery, multipoint pairing, and a fold-flat hinge for commuting.',
    image: 'https://picsum.photos/seed/hp03/600/600',
    stock: 20,
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
