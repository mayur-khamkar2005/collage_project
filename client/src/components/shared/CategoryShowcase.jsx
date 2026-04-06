import { Link } from 'react-router-dom';
import { storeCategories } from '../../data/storeCategories';

const CategoryShowcase = ({
  products = [],
  selectedCategory = null,
  title = 'Browse by category',
  description = 'Shop by collection to find the gear that fits your routine faster.',
  allCategoriesHref = '/products'
}) => {
  const categoryCards = storeCategories.map((category) => {
    const categoryProducts = products.filter((product) => product.category === category.slug);
    const previewImage = categoryProducts[0]?.image || category.previewImage || '/fallback-image.svg';
    const productCount = categoryProducts.length;
    const productCountLabel = productCount > 0 ? `${productCount} items` : 'See products';
    const isActive = selectedCategory === category.slug;

    const commonClassName = `group overflow-hidden rounded-[28px] border p-5 text-left transition ${
      isActive
        ? 'border-primary-300 bg-primary-50/90 shadow-lg shadow-primary-100/60'
        : 'border-white/80 bg-white/80 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-slate-900/5'
    }`;

    const content = (
      <>
        <div className={`rounded-[24px] bg-gradient-to-br ${category.accentClassName} p-4 shadow-inner shadow-white/40`}>
          <img
            src={previewImage}
            alt={category.label}
            className="h-36 w-full rounded-[20px] object-cover"
            onError={(event) => {
              event.target.src = '/fallback-image.svg';
            }}
          />
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">{category.label}</h3>
          <span className="badge-chip">{productCountLabel}</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-500">{category.description}</p>
      </>
    );

    return (
      <Link
        key={category.slug}
        to={`/categories/${category.slug}`}
        className={`${commonClassName} block`}
      >
        {content}
      </Link>
    );
  });

  return (
    <section className="space-y-6">
      <div>
        <span className="eyebrow">Categories</span>
        <h2 className="section-heading mt-3">{title}</h2>
        <p className="mt-3 max-w-2xl text-slate-500">{description}</p>
      </div>

      {allCategoriesHref ? (
        <div className="flex flex-wrap gap-3">
          <Link
            to={allCategoriesHref}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-slate-950 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-700'
            }`}
          >
            All categories
          </Link>
          {storeCategories.map((category) => (
            <Link
              key={category.slug}
              to={`/categories/${category.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === category.slug
                  ? 'bg-primary-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-700'
              }`}
            >
              {category.label}
            </Link>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {categoryCards}
      </div>
    </section>
  );
};

export default CategoryShowcase;
