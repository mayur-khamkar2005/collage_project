import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setWishlist } from '../../store/slices/wishlistSlice';
import { wishlistService } from '../../services/wishlistService';
import { toast } from '../../utils/toast';

const variants = {
  icon:
    'rounded-full border border-white/80 bg-white/90 p-3 text-slate-600 shadow-lg shadow-slate-900/10 transition hover:text-primary-600',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary-200 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-100'
};

const WishlistButton = ({
  product,
  variant = 'icon',
  className = '',
  iconSize = 20,
  showLabel = false
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { ids: wishlistIds } = useSelector((state) => state.wishlist);

  if (!product?._id) {
    return null;
  }

  const isWishlisted = wishlistIds.includes(product._id);

  const handleWishlist = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to use wishlist');
      navigate('/login');
      return;
    }

    try {
      const response = isWishlisted
        ? await wishlistService.removeFromWishlist(product._id)
        : await wishlistService.addToWishlist(product._id);

      dispatch(setWishlist(response.data));
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const buttonLabel = isWishlisted ? 'Saved to wishlist' : 'Save to wishlist';

  return (
    <button
      type="button"
      onClick={handleWishlist}
      className={`${variants[variant] ?? variants.icon} ${className}`.trim()}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart size={iconSize} className={isWishlisted ? 'fill-primary-500 text-primary-500' : ''} />
      {showLabel ? <span>{buttonLabel}</span> : null}
    </button>
  );
};

export default WishlistButton;
