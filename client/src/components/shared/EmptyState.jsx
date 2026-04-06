import { Package } from 'lucide-react';

const EmptyState = ({
  title = 'Nothing here yet',
  message = 'No items found',
  action,
  actionLabel
}) => {
  return (
    <div className="surface-card flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 rounded-full bg-primary-50 p-4 text-primary-600">
        <Package size={34} />
      </div>
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-3 max-w-md text-slate-500">{message}</p>
      {action && actionLabel && (
        <button
          onClick={action}
          className="btn-primary mt-6"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
