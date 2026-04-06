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
    title: 'Top picks',
    description: 'Shop bestsellers, everyday essentials, and fresh new arrivals in one place.',
    icon: Sparkles
  },
  {
    title: 'Easy checkout',
    description: 'Review your bag, add your address, and place your order in just a few steps.',
    icon: ShieldCheck
  },
  {
    title: 'Order updates',
    description: 'Save favorites for later and keep an eye on every order after checkout.',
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
    return <LoadingSpinner size="lg" message="Loading products..." />;
  }

  return (
    <div className="page-shell space-y-12 py-2">
      <section className="surface-card overflow-hidden px-6 py-10 md:px-10 md:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow">New in store</span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Shop everyday favorites, bestsellers, and new finds.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-500">
              From home essentials to travel gear, everything is easier to browse, save, and order.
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
              <div className="stat-card border-primary-100 bg-primary-50/85">
                <p className="text-3xl font-semibold text-slate-950">{products.length}</p>
                <p className="mt-1 text-sm text-slate-500">Products ready to shop</p>
              </div>
              <div className="stat-card">
                <p className="text-3xl font-semibold text-slate-950">24/7</p>
                <p className="mt-1 text-sm text-slate-500">Easy checkout any time you are ready</p>
              </div>
              <div className="stat-card border-amber-100 bg-amber-50/85">
                <p className="text-3xl font-semibold text-slate-950">New</p>
                <p className="mt-1 text-sm text-slate-500">Wishlist, reviews, and past orders</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map(({ title, description, icon }) => (
              <div key={title} className="surface-subtle p-5">
                <div className="icon-shell mb-4">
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
        title="Shop by department"
        description="Browse the main categories and head straight to what you need."
      />

      <section className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Popular right now</span>
            <h2 className="section-heading mt-3">Products shoppers are loving</h2>
            <p className="mt-3 max-w-2xl text-slate-500">
              See what is new, save your favorites, and add the right picks to your bag.
            </p>
          </div>

          <Link to="/products" className="btn-secondary">
            Shop all products
            <ArrowRight size={18} />
          </Link>
        </div>

        {products.length === 0 ? (
          <EmptyState
            title="No products available"
            message="Products will show up here as soon as you add them."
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
