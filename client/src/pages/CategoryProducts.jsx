import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CategoryShowcase from '../components/shared/CategoryShowcase';
import CatalogHeader from '../components/shared/CatalogHeader';
import EmptyState from '../components/shared/EmptyState';
import PaginationControls from '../components/shared/PaginationControls';
import ProductFilters from '../components/shared/ProductFilters';
import ProductGrid from '../components/shared/ProductGrid';
import { getStoreCategoryBySlug } from '../data/storeCategories';
import { productService } from '../services/productService';
import { setProducts, setLoading, setError } from '../store/slices/productSlice';
import { toast } from '../utils/toast';

const defaultFilters = {
  search: '',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
  page: 1
};

const CategoryProducts = () => {
  const { slug } = useParams();
  const category = getStoreCategoryBySlug(slug);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products, loading, pagination } = useSelector((state) => state.product);
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    if (!category) {
      return;
    }

    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        const response = await productService.getAll({
          ...filters,
          category: slug
        });
        dispatch(setProducts(response.data));
      } catch (error) {
        toast.error(error.message);
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [category, dispatch, filters, slug]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((previousFilters) => ({ ...previousFilters, [name]: value, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters((previousFilters) => ({ ...previousFilters, page }));
  };

  if (!category) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          title="Category not found"
          message="That category does not exist in the current storefront. Try jumping back to the full catalog."
          action={() => navigate('/products')}
          actionLabel="Open catalog"
        />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <CatalogHeader
        eyebrow={`${category.label} collection`}
        title={`Shop every ${category.label.toLowerCase()} product in one place`}
        description={category.description}
        meta={
          <>
            Showing <span className="font-semibold text-slate-900">{pagination.total}</span>{' '}
            items in <span className="font-semibold text-slate-900">{category.label}</span>
          </>
        }
        actions={
          <>
            <Link to="/products" className="btn-secondary">
              Back to catalog
            </Link>
            <span className="badge-chip">
              Page {pagination.current} of {pagination.pages}
            </span>
          </>
        }
      />

      <section className="surface-card px-6 py-8 md:px-8">
        <ProductFilters
          filters={filters}
          onChange={handleFilterChange}
          showCategoryFilter={false}
          categoryLabel={category.label}
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={() => setFilters(defaultFilters)} className="btn-secondary">
            Clear filters
          </button>
        </div>
      </section>

      <CategoryShowcase
        products={products}
        selectedCategory={category.slug}
        title={`Explore more from ${category.label}`}
        description="Move between dedicated category pages while keeping the same clean browsing flow."
        allCategoriesHref="/products"
      />

      <ProductGrid
        products={products}
        loading={loading}
        loadingMessage={`Loading ${category.label.toLowerCase()} products...`}
        emptyTitle={`No ${category.label.toLowerCase()} products match these filters`}
        emptyMessage="Try clearing one of the filters or head back to the full catalog to browse more products."
        action={() => setFilters(defaultFilters)}
        actionLabel="Reset filters"
      />

      <PaginationControls
        currentPage={pagination.current}
        totalPages={pagination.pages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default CategoryProducts;
