import { createElement, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ArrowRight, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import CategoryShowcase from '../components/shared/CategoryShowcase';
import ProductCard from '../components/shared/ProductCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';
import { setProducts, setLoading, setError } from '../store/slices/productSlice';
import { productService } from '../services/productService';
import { toast } from '../utils/toast';

const highlights = [
  {
    title: 'Curated picks',
    description: 'A calmer storefront with cleaner cards, smarter filters, and sharper product pages.',
    icon: Sparkles
  },
  {
    title: 'Secure checkout',
    description: 'Protected orders, stock validation, and stronger backend safeguards behind every purchase.',
    icon: ShieldCheck
  },
  {
    title: 'Fast delivery',
    description: 'A smoother cart and checkout flow that keeps shoppers moving without dead ends.',
    icon: Truck
  }
];

const Home = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);
  const [loadingPage, setLoadingPage] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));
        const response = await productService.getAll({ limit: 24, sort: 'newest' });
        dispatch(setProducts(response.data));
      } catch (error) {
        toast.error(error.message);
        dispatch(setError(error.message));
      } finally {
        setLoadingPage(false);
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [dispatch]);

  if (loadingPage) {
    return <LoadingSpinner size="lg" message="Loading the storefront..." />;
  }

  return (
    <div className="page-shell space-y-12 py-2">
      <section className="surface-card overflow-hidden px-6 py-10 md:px-10 md:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow">Refined shopping experience</span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A cleaner storefront for discovering products without the clutter.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-500">
              ShopHub now feels faster, sharper, and more complete across browsing, cart,
              checkout, wishlist, and order tracking.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Explore products
              </Link>
              <Link to="/wishlist" className="btn-secondary">
                Saved items
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-primary-100 bg-primary-50 px-4 py-4">
                <p className="text-3xl font-semibold text-slate-950">{products.length}</p>
                <p className="mt-1 text-sm text-slate-500">Featured products loaded</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-3xl font-semibold text-slate-950">24/7</p>
                <p className="mt-1 text-sm text-slate-500">API health checks and protected flows</p>
              </div>
              <div className="rounded-3xl border border-amber-100 bg-amber-50 px-4 py-4">
                <p className="text-3xl font-semibold text-slate-950">New</p>
                <p className="mt-1 text-sm text-slate-500">Reviews, wishlist, and order history</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map(({ title, description, icon }) => (
              <div key={title} className="rounded-[26px] border border-slate-200 bg-slate-50/80 p-5">
                <div className="mb-4 inline-flex rounded-2xl bg-white p-3 text-primary-600 shadow-sm">
                  {createElement(icon, { size: 22 })}
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CategoryShowcase
        products={products}
        title="Six ready-made categories for your storefront"
        description="The sample catalog now includes structured categories and product art so the store feels populated from the first load."
      />

      <section className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Featured collection</span>
            <h2 className="section-heading mt-3">Fresh inventory ready to explore</h2>
            <p className="mt-3 max-w-2xl text-slate-500">
              Browse the latest products, save favorites, and move straight into checkout with a cleaner flow.
            </p>
          </div>

          <Link to="/products" className="btn-secondary">
            View full catalog
            <ArrowRight size={18} />
          </Link>
        </div>

        {products.length === 0 ? (
          <EmptyState
            title="No products available"
            message="Add a few products from the backend and they will appear here automatically."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
