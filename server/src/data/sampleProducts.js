const categoryImagePool = {
  audio: [
    'https://images.pexels.com/photos/13106285/pexels-photo-13106285.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/14540985/pexels-photo-14540985.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  workspace: [
    'https://images.pexels.com/photos/17479952/pexels-photo-17479952.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/34946383/pexels-photo-34946383.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  home: [
    'https://images.pexels.com/photos/34578082/pexels-photo-34578082.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/11269537/pexels-photo-11269537.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  kitchen: [
    'https://images.pexels.com/photos/7460165/pexels-photo-7460165.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4509047/pexels-photo-4509047.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  fitness: [
    'https://images.pexels.com/photos/6193815/pexels-photo-6193815.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/8534799/pexels-photo-8534799.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ],
  travel: [
    'https://images.pexels.com/photos/10820375/pexels-photo-10820375.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/4577119/pexels-photo-4577119.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ]
};

const rawProducts = [
  {
    name: 'Nova Wireless Headphones',
    description: 'Premium over-ear headphones with balanced audio, adaptive noise control, and a soft-fit headband for all-day listening.',
    price: 179,
    category: 'audio',
    stock: 34,
    ratings: 4.8,
    numReviews: 126
  },
  {
    name: 'Pulse Mini Speaker',
    description: 'A compact Bluetooth speaker with clear mids, strong bass, and a water-resistant shell for desk setups or weekend trips.',
    price: 89,
    category: 'audio',
    stock: 48,
    ratings: 4.6,
    numReviews: 94
  },
  {
    name: 'Studio USB Microphone',
    description: 'Creator-friendly cardioid microphone with quick mute control, desktop stand, and crisp voice capture for streaming or calls.',
    price: 129,
    category: 'audio',
    stock: 22,
    ratings: 4.7,
    numReviews: 73
  },
  {
    name: 'QuietLoop Earbuds',
    description: 'Pocket-size true wireless earbuds with low-latency mode, fast pairing, and a travel case that charges in under an hour.',
    price: 109,
    category: 'audio',
    stock: 41,
    ratings: 4.5,
    numReviews: 88
  },
  {
    name: 'Orbit Mechanical Keyboard',
    description: 'Tactile mechanical keyboard with compact layout, warm backlighting, and a sound-dampened frame for focused work.',
    price: 139,
    category: 'workspace',
    stock: 27,
    ratings: 4.9,
    numReviews: 112
  },
  {
    name: 'Draft Adjustable Desk Lamp',
    description: 'Minimal desk lamp with adjustable warmth, glare control, and a rotating arm built for long design and coding sessions.',
    price: 74,
    category: 'workspace',
    stock: 39,
    ratings: 4.6,
    numReviews: 65
  },
  {
    name: 'Canvas Desk Organizer',
    description: 'A modular organizer set with trays, pen cup, and cable slot to keep notebooks, chargers, and accessories in one place.',
    price: 49,
    category: 'workspace',
    stock: 56,
    ratings: 4.4,
    numReviews: 52
  },
  {
    name: 'Focus Monitor Stand',
    description: 'Elevated monitor stand with hidden storage and a wide shelf that clears desk clutter while improving screen height.',
    price: 68,
    category: 'workspace',
    stock: 31,
    ratings: 4.7,
    numReviews: 60
  },
  {
    name: 'Halo Smart Floor Lamp',
    description: 'Ambient floor lamp with app-free touch scenes, dimmable glow, and a slim profile that fits corners beautifully.',
    price: 119,
    category: 'home',
    stock: 25,
    ratings: 4.7,
    numReviews: 84
  },
  {
    name: 'Nest Air Purifier',
    description: 'Quiet room purifier with dual filters, real-time air feedback, and auto mode for bedrooms, lounges, and studios.',
    price: 209,
    category: 'home',
    stock: 18,
    ratings: 4.8,
    numReviews: 101
  },
  {
    name: 'Linen Throw Blanket',
    description: 'Soft woven throw with breathable texture, oversized coverage, and a neutral palette that lifts any sofa or reading nook.',
    price: 59,
    category: 'home',
    stock: 63,
    ratings: 4.5,
    numReviews: 47
  },
  {
    name: 'Ember Aroma Diffuser',
    description: 'Ceramic diffuser with warm accent light and quiet mist delivery for calm evening routines and cozy corners.',
    price: 64,
    category: 'home',
    stock: 29,
    ratings: 4.4,
    numReviews: 33
  },
  {
    name: 'Copper Brew Kettle',
    description: 'Gooseneck kettle designed for clean pour control, stovetop compatibility, and a polished finish that looks great on display.',
    price: 72,
    category: 'kitchen',
    stock: 37,
    ratings: 4.6,
    numReviews: 58
  },
  {
    name: 'Slice Smart Blender',
    description: 'Countertop blender with one-touch presets, easy-clean jar, and enough power for smoothies, soups, and dressings.',
    price: 149,
    category: 'kitchen',
    stock: 21,
    ratings: 4.7,
    numReviews: 79
  },
  {
    name: 'Marble Serve Board',
    description: 'Elegant serve board for fruit, cheese, and desserts with a cool-touch stone top and a sturdy carrying edge.',
    price: 44,
    category: 'kitchen',
    stock: 44,
    ratings: 4.3,
    numReviews: 26
  },
  {
    name: 'FreshPrep Storage Set',
    description: 'Stackable storage containers with clean-lock lids, pantry labels, and sizes made for meal prep or dry goods.',
    price: 54,
    category: 'kitchen',
    stock: 52,
    ratings: 4.5,
    numReviews: 41
  },
  {
    name: 'Core Flex Yoga Mat',
    description: 'Cushioned grip mat with alignment marks, sweat-friendly texture, and enough length for stretch, balance, and flow work.',
    price: 69,
    category: 'fitness',
    stock: 47,
    ratings: 4.8,
    numReviews: 116
  },
  {
    name: 'LiftPro Resistance Set',
    description: 'Five-band resistance kit with handles, anchors, and carry bag for compact strength sessions at home or on the road.',
    price: 79,
    category: 'fitness',
    stock: 36,
    ratings: 4.6,
    numReviews: 68
  },
  {
    name: 'Sprint Smart Bottle',
    description: 'Insulated hydration bottle with timed reminder ring, easy-carry loop, and a finish built for training sessions.',
    price: 45,
    category: 'fitness',
    stock: 61,
    ratings: 4.4,
    numReviews: 38
  },
  {
    name: 'Recover Massage Roller',
    description: 'Dense foam recovery roller that targets muscle tension after workouts while staying compact enough for daily use.',
    price: 39,
    category: 'fitness',
    stock: 57,
    ratings: 4.5,
    numReviews: 44
  },
  {
    name: 'Atlas Weekender Bag',
    description: 'Travel-ready duffel with padded laptop sleeve, shoe compartment, and a structured base for overnight packing.',
    price: 129,
    category: 'travel',
    stock: 24,
    ratings: 4.8,
    numReviews: 92
  },
  {
    name: 'Aero Packing Cube Set',
    description: 'Compression packing cubes with mesh windows and easy-pull zips for tidier carry-ons and faster hotel unpacking.',
    price: 42,
    category: 'travel',
    stock: 71,
    ratings: 4.6,
    numReviews: 55
  },
  {
    name: 'TrailSip Travel Mug',
    description: 'Leak-resistant mug with ceramic-lined interior and dual-open lid for coffee runs, train commutes, and road trips.',
    price: 36,
    category: 'travel',
    stock: 66,
    ratings: 4.4,
    numReviews: 39
  },
  {
    name: 'Roam Power Bank',
    description: 'Slim high-capacity power bank with dual-device charging, quick top-up support, and a cable-friendly travel pouch.',
    price: 59,
    category: 'travel',
    stock: 43,
    ratings: 4.7,
    numReviews: 63
  }
];

const imageUsageCounter = {};

const sampleProducts = rawProducts.map((product) => {
  const categoryImages = categoryImagePool[product.category] || ['/images/default-product.svg'];
  const currentIndex = imageUsageCounter[product.category] || 0;
  imageUsageCounter[product.category] = currentIndex + 1;

  return {
    ...product,
    image: categoryImages[currentIndex % categoryImages.length]
  };
});

module.exports = sampleProducts;
