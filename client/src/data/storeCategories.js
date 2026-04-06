export const storeCategories = [
  {
    slug: 'audio',
    label: 'Audio',
    description: 'Headphones, speakers, earbuds, and creator gear.',
    accentClassName: 'from-sky-100 via-sky-50 to-white'
  },
  {
    slug: 'workspace',
    label: 'Workspace',
    description: 'Desk tools, lighting, and focused productivity picks.',
    accentClassName: 'from-slate-200 via-slate-100 to-white'
  },
  {
    slug: 'home',
    label: 'Home',
    description: 'Comfort pieces and smart everyday upgrades.',
    accentClassName: 'from-amber-100 via-amber-50 to-white'
  },
  {
    slug: 'kitchen',
    label: 'Kitchen',
    description: 'Prep tools and countertop essentials for daily cooking.',
    accentClassName: 'from-orange-100 via-orange-50 to-white'
  },
  {
    slug: 'fitness',
    label: 'Fitness',
    description: 'Recovery, hydration, and compact training gear.',
    accentClassName: 'from-emerald-100 via-emerald-50 to-white'
  },
  {
    slug: 'travel',
    label: 'Travel',
    description: 'Bags, organizers, and on-the-go accessories.',
    accentClassName: 'from-blue-100 via-blue-50 to-white'
  }
];

export const getStoreCategoryBySlug = (slug) =>
  storeCategories.find((category) => category.slug === slug) || null;
