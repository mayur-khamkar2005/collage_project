import { useEffect, useState } from 'react';
import CategoryShowcase from '../components/shared/CategoryShowcase';
import { useSelector, useDispatch } from 'react-redux';
import CatalogHeader from '../components/shared/CatalogHeader';
import PaginationControls from '../components/shared/PaginationControls';
import ProductFilters from '../components/shared/ProductFilters';
import ProductGrid from '../components/shared/ProductGrid';
import { setProducts, setLoading, setError } from '../store/slices/productSlice';
import { productService } from '../services/productService';
import { toast } from '../utils/toast';

const defaultFilters = {
  search: '',
  category: 'all',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
  page: 1
};

const ProductList = () => {
  const dispatch = useDispatch();
  const { products, loading, pagination } = useSelector((state) => state.product);
  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        const response = await productService.getAll(filters);
        dispatch(setProducts(response.data));
      } catch (error) {
        toast.error(error.message);
        dispatch(setError(error.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [dispatch, filters]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((previousFilters) => ({ ...previousFilters, [name]: value, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters((previousFilters) => ({ ...previousFilters, page }));
  };

  return (
    <div className="page-shell space-y-8 py-2">
      <CatalogHeader
        eyebrow="Catalog"
        title="Browse every product with smarter controls"
        description="Search, sort, filter by price, and move through paginated results without losing your place."
        meta={
          <>
            Showing <span className="font-semibold text-slate-900">{pagination.total}</span> items
          </>
        }
        actions={
          <>
            <span className="badge-chip">
              Page {pagination.current} of {pagination.pages}
            </span>
          </>
        }
      />

      <section className="surface-card px-6 py-8 md:px-8">
        <ProductFilters filters={filters} onChange={handleFilterChange} />

        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={() => setFilters(defaultFilters)} className="btn-secondary">
            Clear filters
          </button>
        </div>
      </section>

      <CategoryShowcase
        products={products}
        title="Jump between catalog categories"
        description="Open a dedicated category page from any card, or keep using the catalog filters below for a broader search."
        selectedCategory={filters.category}
        allCategoriesHref="/products"
      />

      <ProductGrid
        products={products}
        loading={loading}
        loadingMessage="Refreshing products..."
        emptyTitle="No matching products"
        emptyMessage="Try widening your search or clearing one of the filters to see more results."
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

export default ProductList;
