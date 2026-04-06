import EmptyState from './EmptyState';
import LoadingSpinner from './LoadingSpinner';
import ProductCard from './ProductCard';

const ProductGrid = ({
  products,
  loading,
  loadingMessage,
  emptyTitle,
  emptyMessage,
  action,
  actionLabel
}) => {
  if (loading) {
    return (
      <div className="surface-card">
        <LoadingSpinner size="lg" message={loadingMessage} />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
        action={action}
        actionLabel={actionLabel}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
