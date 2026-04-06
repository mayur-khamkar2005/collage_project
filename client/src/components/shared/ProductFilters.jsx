import { storeCategories } from '../../data/storeCategories';

const ProductFilters = ({
  filters,
  onChange,
  showCategoryFilter = true,
  categoryLabel = null
}) => {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
      <input
        type="text"
        name="search"
        placeholder="Search products..."
        value={filters.search}
        onChange={onChange}
        className="field xl:col-span-2"
      />

      {showCategoryFilter ? (
        <select
          name="category"
          value={filters.category}
          onChange={onChange}
          className="field"
        >
          <option value="all">All Categories</option>
          {storeCategories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.label}
            </option>
          ))}
        </select>
      ) : (
        <div className="field flex items-center justify-between gap-3 bg-slate-50 text-sm text-slate-500">
          <span>Category</span>
          <span className="font-semibold text-slate-900">{categoryLabel}</span>
        </div>
      )}

      <select name="sort" value={filters.sort} onChange={onChange} className="field">
        <option value="newest">Newest first</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest rated</option>
      </select>

      <input
        type="number"
        name="minPrice"
        placeholder="Min price"
        value={filters.minPrice}
        onChange={onChange}
        className="field"
      />

      <input
        type="number"
        name="maxPrice"
        placeholder="Max price"
        value={filters.maxPrice}
        onChange={onChange}
        className="field"
      />
    </div>
  );
};

export default ProductFilters;
