import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/shared/ProductCard';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';

const Wishlist = () => {
  const navigate = useNavigate();
  const { items, isLoaded } = useSelector((state) => state.wishlist);

  if (!isLoaded) {
    return <LoadingSpinner size="lg" message="Loading your wishlist..." />;
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <section className="surface-card px-6 py-8 md:px-8">
        <span className="eyebrow">Wishlist</span>
        <h1 className="section-heading mt-3">Everything you saved for later</h1>
        <p className="mt-3 max-w-2xl text-slate-500">
          Your saved products now have a real home instead of only a button on each card.
        </p>
      </section>

      {items.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          message="Tap the heart on any product card and it will appear here."
          action={() => navigate('/products')}
          actionLabel="Browse products"
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
