import { useEffect, useState } from 'react';
import { PlusCircle, RefreshCcw } from 'lucide-react';
import AdminProductForm from '../components/admin/AdminProductForm';
import AdminProductInventory from '../components/admin/AdminProductInventory';
import CatalogHeader from '../components/shared/CatalogHeader';
import EmptyState from '../components/shared/EmptyState';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import { storeCategories } from '../data/storeCategories';
import { productService } from '../services/productService';
import { toast } from '../utils/toast';

const defaultFilters = {
  search: '',
  category: 'all'
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState(defaultFilters);
  const [formVersion, setFormVersion] = useState(0);

  const loadProducts = async ({ keepLoadingState = true } = {}) => {
    if (keepLoadingState) {
      setLoadingProducts(true);
    }

    try {
      const response = await productService.getAll({ limit: 100, sort: 'newest' });
      setProducts(response.data.products);
    } catch (error) {
      toast.error(error.message);
    } finally {
      if (keepLoadingState) {
        setLoadingProducts(false);
      }
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const visibleProducts = products.filter((product) => {
    const matchesSearch =
      filters.search.trim() === '' ||
      product.name.toLowerCase().includes(filters.search.trim().toLowerCase()) ||
      product.description.toLowerCase().includes(filters.search.trim().toLowerCase());

    const matchesCategory =
      filters.category === 'all' || product.category === filters.category;

    return matchesSearch && matchesCategory;
  });

  const outOfStockCount = products.filter((product) => product.stock === 0).length;
  const remoteImageCount = products.filter((product) => /^https?:\/\//i.test(product.image)).length;

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value
    }));
  };

  const buildPayload = ({ values, imageFile }) => {
    const payload = new FormData();

    payload.append('name', values.name);
    payload.append('description', values.description);
    payload.append('price', values.price);
    payload.append('category', values.category);
    payload.append('stock', values.stock);
    payload.append('imageUrl', values.imageUrl ?? '');

    if (imageFile) {
      payload.append('image', imageFile);
    }

    return payload;
  };

  const handleSaveProduct = async (productInput) => {
    setIsSaving(true);

    try {
      const payload = buildPayload(productInput);

      if (selectedProduct?._id) {
        await productService.update(selectedProduct._id, payload);
        toast.success('Product updated');
      } else {
        await productService.create(payload);
        toast.success('Product created');
        setFormVersion((currentVersion) => currentVersion + 1);
      }

      setSelectedProduct(null);
      await loadProducts({ keepLoadingState: false });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = async (product) => {
    const shouldDelete = window.confirm(`Remove "${product.name}" from your store?`);

    if (!shouldDelete) {
      return;
    }

    setDeletingProductId(product._id);

    try {
      await productService.delete(product._id);

      if (selectedProduct?._id === product._id) {
        setSelectedProduct(null);
      }

      toast.success('Product deleted');
      await loadProducts({ keepLoadingState: false });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingProductId('');
    }
  };

  return (
    <div className="page-shell space-y-8 py-2">
      <CatalogHeader
        eyebrow="Store manager"
        title="Manage products for your shop"
        description="Add new products, update details, and remove items you no longer want to sell."
        meta={
          <>
            <span className="font-semibold text-slate-900">{products.length}</span> products in your shop
          </>
        }
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                setSelectedProduct(null);
                setFormVersion((currentVersion) => currentVersion + 1);
              }}
              className="btn-primary"
            >
              <PlusCircle size={18} />
              New product
            </button>
            <button
              type="button"
              onClick={() => loadProducts()}
              className="btn-secondary"
            >
              <RefreshCcw size={18} />
              Refresh
            </button>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        <div className="stat-card">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Inventory</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {products.length}
          </p>
          <p className="mt-2 text-sm text-slate-500">Products currently listed in your shop.</p>
        </div>
        <div className="stat-card">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Web image links</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {remoteImageCount}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Products currently using image links from the web.
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Attention needed</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {outOfStockCount}
          </p>
          <p className="mt-2 text-sm text-slate-500">Products that may need restocking or removing.</p>
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <AdminProductForm
          key={`${selectedProduct?._id ?? 'new-product'}-${formVersion}`}
          product={selectedProduct}
          isSaving={isSaving}
          onCancel={() => setSelectedProduct(null)}
          onSubmit={handleSaveProduct}
        />

        <div className="space-y-6">
          <section className="surface-card px-6 py-6">
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                className="field"
                placeholder="Search products..."
              />

              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="field"
              >
                <option value="all">All categories</option>
                {storeCategories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFilters(defaultFilters)}
                className="btn-secondary"
              >
                Clear filters
              </button>
              <span className="badge-chip">{visibleProducts.length} matching items</span>
            </div>
          </section>

          {loadingProducts ? (
            <div className="surface-card">
              <LoadingSpinner size="lg" message="Loading products..." />
            </div>
          ) : visibleProducts.length === 0 ? (
            <EmptyState
              title="No products match these filters"
              message="Try clearing the filters, or add a new product to your shop."
              action={() => setFilters(defaultFilters)}
              actionLabel="Reset filters"
            />
          ) : (
            <AdminProductInventory
              products={visibleProducts}
              activeProductId={selectedProduct?._id}
              deletingProductId={deletingProductId}
              onEdit={setSelectedProduct}
              onDelete={handleDeleteProduct}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
