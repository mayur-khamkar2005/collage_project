import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CatalogHeader from '../components/shared/CatalogHeader';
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
      <CatalogHeader
        eyebrow="Wishlist"
        title="Everything you saved for later"
        description="Keep your favorite finds here and come back when you are ready to buy."
        meta={
          <>
            <span className="font-semibold text-slate-900">{items.length}</span> saved products
          </>
        }
        actions={
          <>
            <Link to="/products" className="btn-secondary">
              Browse more products
            </Link>
          </>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          message="Tap the heart on any product and it will show up here."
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
