import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PackageCheck } from 'lucide-react';
import { orderService } from '../services/orderService';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import EmptyState from '../components/shared/EmptyState';
import { formatDate, formatPrice } from '../utils/formatters';
import { toast } from '../utils/toast';

const statusStyles = {
  pending: 'bg-amber-50 text-amber-700',
  processing: 'bg-sky-50 text-sky-700',
  shipped: 'bg-violet-50 text-violet-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-red-50 text-red-700'
};

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderService.getMyOrders();
        setOrders(response.data);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <LoadingSpinner size="lg" message="Loading your orders..." />;
  }

  if (orders.length === 0) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          title="No orders yet"
          message="Once you place an order, it will appear here with status, totals, and shipping details."
          action={() => navigate('/products')}
          actionLabel="Browse products"
        />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8 py-2">
      <section className="surface-card px-6 py-8 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Orders</span>
            <h1 className="section-heading mt-3">Track every order in one place</h1>
            <p className="mt-3 max-w-2xl text-slate-500">
              This page closes the loop on the shopping journey with order totals, dates, shipping data, and statuses.
            </p>
          </div>
          <Link to="/products" className="btn-secondary">
            Continue shopping
          </Link>
        </div>
      </section>

      <div className="space-y-4">
        {orders.map((order) => (
          <article key={order._id} className="surface-card p-6 md:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">
                    <PackageCheck size={20} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Order</p>
                    <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                      #{order._id.slice(-8).toUpperCase()}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-500">Placed on {formatDate(order.createdAt)}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className={`badge-chip capitalize ${statusStyles[order.status] ?? 'bg-slate-100 text-slate-600'}`}>
                  {order.status}
                </span>
                <span className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                  {formatPrice(order.totalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={`${order._id}-${item.product}`} className="flex gap-4 rounded-[24px] bg-slate-50 p-4">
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

              <div className="rounded-[24px] bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Shipping address</p>
                <div className="mt-4 space-y-1 text-sm text-slate-600">
                  <p>{order.shippingAddress.street}</p>
                  <p>
                    {order.shippingAddress.city}, {order.shippingAddress.state}
                  </p>
                  <p>
                    {order.shippingAddress.zipCode}, {order.shippingAddress.country}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Orders;
