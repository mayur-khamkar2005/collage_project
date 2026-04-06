import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, MessageSquare, ShoppingCart, Trash2 } from 'lucide-react';
import {
  clearCurrentProduct,
  setCurrentProduct,
  setLoading,
  setError
} from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import { productService } from '../services/productService';
import { reviewService } from '../services/reviewService';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';
import RatingStars from '../components/shared/RatingStars';
import WishlistButton from '../components/shared/WishlistButton';
import { formatDate, formatPrice } from '../utils/formatters';
import { toast } from '../utils/toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentProduct, loading } = useSelector((state) => state.product);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      try {
        dispatch(setLoading(true));
        const [productResponse, reviewsResponse] = await Promise.all([
          productService.getById(id),
          reviewService.getProductReviews(id)
        ]);

        if (!cancelled) {
          dispatch(setCurrentProduct(productResponse.data));
          setReviews(reviewsResponse.data);
        }
      } catch (error) {
        if (!cancelled) {
          toast.error(error.message);
          dispatch(setError(error.message));
          setReviews([]);
        }
      } finally {
        if (!cancelled) {
          dispatch(setLoading(false));
          setReviewsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      cancelled = true;
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  const refreshProductData = async () => {
    const [productResponse, reviewsResponse] = await Promise.all([
      productService.getById(id),
      reviewService.getProductReviews(id)
    ]);

    dispatch(setCurrentProduct(productResponse.data));
    setReviews(reviewsResponse.data);
  };

  const handleAddToCart = () => {
    if (currentProduct.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }

    dispatch(addToCart({ product: currentProduct, quantity }));
    toast.success('Added to cart');
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to leave a review');
      navigate('/login');
      return;
    }

    setSubmittingReview(true);

    try {
      await reviewService.addReview({
        productId: id,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment.trim()
      });

      await refreshProductData();
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review saved');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await reviewService.deleteReview(reviewId);
      await refreshProductData();
      toast.success('Review deleted');
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading && !currentProduct) {
    return <LoadingSpinner size="lg" message="Loading product details..." />;
  }

  if (!currentProduct) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          title="Product not found"
          message="The product you requested could not be loaded."
          action={() => navigate('/products')}
          actionLabel="Back to products"
        />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <button
        onClick={() => navigate(-1)}
        className="btn-secondary"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <section className="surface-card overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative bg-slate-100">
            <img
              src={currentProduct.image || '/fallback-image.svg'}
              alt={currentProduct.name}
              className="h-full min-h-[380px] w-full object-cover"
              onError={(event) => {
                event.target.src = '/fallback-image.svg';
              }}
            />
          </div>

          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-chip capitalize">{currentProduct.category}</span>
              <span
                className={`badge-chip ${
                  currentProduct.stock > 0
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {currentProduct.stock > 0 ? `${currentProduct.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950">
              {currentProduct.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <RatingStars rating={currentProduct.ratings} size={18} />
              <span className="text-sm font-medium text-slate-500">
                {currentProduct.numReviews > 0
                  ? `${currentProduct.ratings.toFixed(1)} from ${currentProduct.numReviews} reviews`
                  : 'No reviews yet'}
              </span>
            </div>

            <p className="mt-6 text-4xl font-semibold tracking-tight text-slate-950">
              {formatPrice(currentProduct.price)}
            </p>

            <p className="mt-6 text-base leading-8 text-slate-500">
              {currentProduct.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="stat-card px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Quality</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">Popular choice</p>
              </div>
              <div className="stat-card px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Shipping</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">Fast shipping available</p>
              </div>
              <div className="stat-card px-4 py-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Returns</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">Easy returns</p>
              </div>
            </div>

            {currentProduct.stock > 0 ? (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-semibold text-slate-700 shadow-sm"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-slate-900">{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((currentQuantity) => Math.min(currentProduct.stock, currentQuantity + 1))
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-semibold text-slate-700 shadow-sm"
                  >
                    +
                  </button>
                </div>

                <button onClick={handleAddToCart} className="btn-primary">
                  <ShoppingCart size={18} />
                  Add {quantity} to cart
                </button>

                <WishlistButton
                  product={currentProduct}
                  variant="secondary"
                  iconSize={18}
                  showLabel
                />
              </div>
            ) : (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  disabled
                  className="rounded-full bg-slate-200 px-5 py-3 text-sm font-semibold text-slate-400"
                >
                  Out of stock
                </button>
                <WishlistButton
                  product={currentProduct}
                  variant="secondary"
                  iconSize={18}
                  showLabel
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="surface-card p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">
              <MessageSquare size={20} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Reviews</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
                Write a review
              </h2>
            </div>
          </div>

          <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Rating</label>
              <select
                name="rating"
                value={reviewForm.rating}
                onChange={(event) =>
                  setReviewForm((currentForm) => ({
                    ...currentForm,
                    rating: event.target.value
                  }))
                }
                className="field"
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Great</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Comment</label>
              <textarea
                name="comment"
                value={reviewForm.comment}
                onChange={(event) =>
                  setReviewForm((currentForm) => ({
                    ...currentForm,
                    comment: event.target.value
                  }))
                }
                className="textarea-field"
                placeholder="What stood out about this product?"
                required
              />
            </div>

            <button type="submit" disabled={submittingReview} className="btn-primary w-full">
              {submittingReview ? 'Saving review...' : 'Post review'}
            </button>

            {!isAuthenticated ? (
              <p className="text-sm text-slate-500">Sign in to leave a review.</p>
            ) : null}
          </form>
        </div>

        <div className="surface-card p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Customer feedback</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">
                Customer reviews
              </h2>
            </div>
            <span className="badge-chip">{reviews.length} reviews</span>
          </div>

          {reviewsLoading ? (
            <LoadingSpinner size="md" message="Loading reviews..." />
          ) : reviews.length === 0 ? (
            <div className="mt-6 rounded-[24px] border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center text-slate-500">
              Be the first to review this product.
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {reviews.map((review) => (
                <article key={review._id} className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-slate-900">{review.user?.name ?? 'Customer'}</h3>
                        <span className="text-sm text-slate-400">{formatDate(review.createdAt)}</span>
                      </div>
                      <div className="mt-2">
                        <RatingStars rating={review.rating} size={15} />
                      </div>
                    </div>

                    {(review.user?._id === user?.id || user?.role === 'admin') && (
                      <button
                        type="button"
                        onClick={() => handleDeleteReview(review._id)}
                        className="rounded-full border border-red-200 bg-white p-2 text-red-600 transition hover:bg-red-50"
                        aria-label="Delete review"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-600">{review.comment}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
