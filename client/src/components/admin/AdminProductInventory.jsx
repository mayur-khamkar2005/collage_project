import { PencilLine, Trash2 } from 'lucide-react';
import { formatDate, formatPrice, truncateText } from '../../utils/formatters';

const AdminProductInventory = ({
  products,
  activeProductId,
  deletingProductId,
  onEdit,
  onDelete
}) => {
  return (
    <section className="surface-card p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Products</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
            Products in your shop
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Update details, check photos, and remove anything you no longer want to sell.
          </p>
        </div>
        <span className="badge-chip">{products.length} items</span>
      </div>

      <div className="mt-8 space-y-4">
        {products.map((product) => {
          const isActive = activeProductId === product._id;
          const isDeleting = deletingProductId === product._id;

          return (
            <article
              key={product._id}
              className={`rounded-[26px] border p-4 transition md:p-5 ${
                isActive
                  ? 'border-primary-300 bg-primary-50/70 shadow-lg shadow-primary-100/70'
                  : 'border-white/80 bg-white/80 hover:border-primary-200 hover:shadow-lg hover:shadow-slate-900/5'
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row">
                <img
                  src={product.image || '/fallback-image.svg'}
                  alt={product.name}
                  className="h-28 w-full rounded-[20px] object-cover md:w-32"
                  onError={(event) => {
                    event.target.src = '/fallback-image.svg';
                  }}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                          {product.name}
                        </h3>
                        <span className="badge-chip capitalize">{product.category}</span>
                        <span
                          className={`badge-chip ${
                            product.stock > 0
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {truncateText(product.description, 170)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="btn-secondary"
                      >
                        <PencilLine size={16} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(product)}
                        disabled={isDeleting}
                        className="btn-danger"
                      >
                        <Trash2 size={16} />
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span>
                      Price: <strong className="text-slate-900">{formatPrice(product.price)}</strong>
                    </span>
                    <span>
                      Rating:{' '}
                      <strong className="text-slate-900">{Number(product.ratings || 0).toFixed(1)}</strong>
                    </span>
                    <span>
                      Reviews: <strong className="text-slate-900">{product.numReviews}</strong>
                    </span>
                    <span>
                      Updated:{' '}
                      <strong className="text-slate-900">{formatDate(product.updatedAt)}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default AdminProductInventory;
