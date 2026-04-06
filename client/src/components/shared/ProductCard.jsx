import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/formatters';
import { toast } from '../../utils/toast';
import RatingStars from './RatingStars';
import WishlistButton from './WishlistButton';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }

    dispatch(addToCart({ product, quantity: 1 }));
    toast.success('Added to cart');
  };

  return (
    <Link to={`/products/${product._id}`} className="group block h-full">
      <article className="surface-card relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-900/10">
        <WishlistButton product={product} className="absolute right-4 top-4 z-10" />

        <div className="relative h-72 overflow-hidden bg-slate-100">
          <img
            src={product.image || '/fallback-image.svg'}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            onError={(event) => {
              event.target.src = '/fallback-image.svg';
            }}
          />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/20 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className="badge-chip border border-white/80 bg-white/85 capitalize text-slate-700 shadow-sm">
              {product.category}
            </span>
          </div>
          {product.stock === 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                Out of stock
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Customer favorite
            </p>
            {product.numReviews > 0 ? (
              <div className="flex items-center gap-2">
                <RatingStars rating={product.ratings} size={14} />
                <span className="text-xs font-medium text-slate-500">
                  {product.ratings.toFixed(1)} ({product.numReviews})
                </span>
              </div>
            ) : (
              <span className="badge-chip">New arrival</span>
            )}
          </div>

          <h3 className="line-clamp-2 text-xl font-semibold tracking-tight text-slate-900">
            {product.name}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
            {product.description}
          </p>

          <div className="soft-divider mt-6 pt-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Price</p>
                <span className="text-3xl font-semibold tracking-tight text-slate-950">
                  {formatPrice(product.price)}
                </span>
              </div>
              <span
                className={`badge-chip ${
                  product.stock > 0 ? 'bg-emerald-50/90 text-emerald-700' : 'bg-red-50/90 text-red-700'
                }`}
              >
                {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
                product.stock === 0
                  ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                  : 'bg-slate-950 text-white hover:bg-primary-700'
              }`}
            >
              <ShoppingCart size={18} />
              Add to cart
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
