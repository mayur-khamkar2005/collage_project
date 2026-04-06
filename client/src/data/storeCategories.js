export const storeCategories = [
  {
    slug: 'audio',
    label: 'Audio',
    description: 'Headphones, speakers, earbuds, and creator gear.',
    accentClassName: 'from-sky-100 via-sky-50 to-white',
    previewImage:
      'https://images.pexels.com/photos/13106285/pexels-photo-13106285.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    slug: 'workspace',
    label: 'Workspace',
    description: 'Desk tools, lighting, and focused productivity picks.',
    accentClassName: 'from-slate-200 via-slate-100 to-white',
    previewImage:
      'https://images.pexels.com/photos/17479952/pexels-photo-17479952.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    slug: 'home',
    label: 'Home',
    description: 'Comfort pieces and smart everyday upgrades.',
    accentClassName: 'from-amber-100 via-amber-50 to-white',
    previewImage:
      'https://images.pexels.com/photos/34578082/pexels-photo-34578082.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    slug: 'kitchen',
    label: 'Kitchen',
    description: 'Prep tools and countertop essentials for daily cooking.',
    accentClassName: 'from-orange-100 via-orange-50 to-white',
    previewImage:
      'https://images.pexels.com/photos/7460165/pexels-photo-7460165.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    slug: 'fitness',
    label: 'Fitness',
    description: 'Recovery, hydration, and compact training gear.',
    accentClassName: 'from-emerald-100 via-emerald-50 to-white',
    previewImage:
      'https://images.pexels.com/photos/6193815/pexels-photo-6193815.jpeg?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    slug: 'travel',
    label: 'Travel',
    description: 'Bags, organizers, and on-the-go accessories.',
    accentClassName: 'from-blue-100 via-blue-50 to-white',
    previewImage:
      'https://images.pexels.com/photos/10820375/pexels-photo-10820375.jpeg?auto=compress&cs=tinysrgb&w=1200'
  }
];

export const getStoreCategoryBySlug = (slug) =>
  storeCategories.find((category) => category.slug === slug) || null;
