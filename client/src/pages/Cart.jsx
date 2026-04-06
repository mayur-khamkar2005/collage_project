import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/formatters';
import CatalogHeader from '../components/shared/CatalogHeader';
import EmptyState from '../components/shared/EmptyState';
import { toast } from '../utils/toast';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      return;
    }

    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
    toast.success('Removed from cart');
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }

    navigate('/checkout');
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success('Cart cleared');
  };

  if (items.length === 0) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          title="Your cart is empty"
          message="Add a few products and they will show up here with a live total."
          action={() => navigate('/products')}
          actionLabel="Continue shopping"
        />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <CatalogHeader
        eyebrow="Cart"
        title="Review your items before checkout"
        description="Update quantities, remove items, and head to checkout when you are ready."
        meta={
          <>
            <span className="font-semibold text-slate-900">{items.length}</span> items in your cart
          </>
        }
        actions={
          <>
            <span className="badge-chip">Bag total {formatPrice(total)}</span>
          </>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item._id} className="surface-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
              <img
                src={item.image || '/fallback-image.svg'}
                alt={item.name}
                className="h-28 w-full rounded-[24px] object-cover sm:w-28"
              />

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Cart item</p>
                  {item.category ? <span className="badge-chip capitalize">{item.category}</span> : null}
                </div>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{item.name}</h2>
                <p className="mt-2 text-base font-semibold text-primary-700">{formatPrice(item.price)}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-400">Line total</p>
                  <p className="text-lg font-semibold text-slate-950">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(item._id)}
                  className="rounded-full border border-red-200 bg-red-50 p-3 text-red-600 transition hover:bg-red-100"
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="surface-card h-fit p-6 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <div className="icon-shell">
              <ShoppingBag size={20} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Summary</p>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Order preview</h2>
            </div>
          </div>

          <div className="surface-subtle mt-6 space-y-3 p-5">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Taxes</span>
              <span>Calculated later</span>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <div className="flex items-center justify-between text-lg font-semibold text-slate-950">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <button onClick={handleCheckout} className="btn-primary mt-6 w-full">
            Proceed to checkout
          </button>
          <button onClick={handleClearCart} className="btn-danger mt-3 w-full">
            Clear cart
          </button>
          <Link to="/products" className="btn-secondary mt-3 w-full">
            Keep shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
