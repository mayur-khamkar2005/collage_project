import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/slices/cartSlice';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/formatters';
import { toast } from '../utils/toast';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const handleChange = (event) => {
    setFormData((currentFormData) => ({
      ...currentFormData,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: items.map((item) => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image
        })),
        shippingAddress: formData,
        totalAmount: total
      };

      await orderService.create(orderData);
      dispatch(clearCart());
      toast.success('Order placed successfully');
      navigate('/orders');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <section className="surface-card px-6 py-8 md:px-8">
        <span className="eyebrow">Checkout</span>
        <h1 className="section-heading mt-3">Complete your order with a safer backend flow</h1>
        <p className="mt-3 max-w-2xl text-slate-500">
          Your shipping details are captured here and the server validates inventory again before saving the order.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="surface-card p-6 md:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Shipping address</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Street address</label>
              <input
                type="text"
                name="street"
                required
                value={formData.street}
                onChange={handleChange}
                className="field"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="field"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">State</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="field"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">ZIP code</label>
                <input
                  type="text"
                  name="zipCode"
                  required
                  value={formData.zipCode}
                  onChange={handleChange}
                  className="field"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Country</label>
                <input
                  type="text"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="field"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary mt-4 w-full">
              {loading ? 'Placing order...' : `Place order for ${formatPrice(total)}`}
            </button>
          </form>
        </section>

        <aside className="surface-card h-fit p-6 md:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Order summary</h2>
          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div key={item._id} className="flex gap-4 rounded-[24px] bg-slate-50 p-4">
                <img
                  src={item.image || '/fallback-image.svg'}
                  alt={item.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">Quantity: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] bg-slate-50 p-5">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
              <span>Delivery</span>
              <span>Free</span>
            </div>
            <div className="mt-4 border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between text-lg font-semibold text-slate-950">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
