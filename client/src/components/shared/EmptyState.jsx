import { Package } from 'lucide-react';

const EmptyState = ({
  title = 'Nothing here yet',
  message = 'No items found',
  action,
  actionLabel
}) => {
  return (
    <div className="surface-card flex flex-col items-center justify-center px-6 py-16 text-center md:px-10">
      <span className="eyebrow">Nothing here yet</span>
      <div className="icon-shell mb-5 mt-5 rounded-full p-4 text-primary-600">
        <Package size={34} />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">{title}</h2>
      <p className="mt-3 max-w-md text-base leading-7 text-slate-500">{message}</p>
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
