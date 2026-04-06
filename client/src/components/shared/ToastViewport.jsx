import { useEffect, useState } from 'react';
import { CheckCircle2, CircleAlert, Info, X } from 'lucide-react';
import { TOAST_EVENT_NAME } from '../../utils/toast';

const variants = {
  success: {
    icon: CheckCircle2,
    container: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    iconColor: 'text-emerald-600'
  },
  error: {
    icon: CircleAlert,
    container: 'border-red-200 bg-red-50 text-red-900',
    iconColor: 'text-red-600'
  },
  info: {
    icon: Info,
    container: 'border-primary-200 bg-primary-50 text-primary-900',
    iconColor: 'text-primary-600'
  }
};

const ToastViewport = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const removeToast = (id) => {
      setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
    };

    const handleToast = (event) => {
      const nextToast = event.detail;

      setToasts((currentToasts) => [...currentToasts.slice(-2), nextToast]);
      window.setTimeout(() => removeToast(nextToast.id), nextToast.duration ?? 3500);
    };

    window.addEventListener(TOAST_EVENT_NAME, handleToast);

    return () => {
      window.removeEventListener(TOAST_EVENT_NAME, handleToast);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const variant = variants[toast.type] ?? variants.info;
        const Icon = variant.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-3xl border px-4 py-4 shadow-lg shadow-slate-900/10 backdrop-blur ${variant.container}`}
          >
            <Icon size={20} className={`mt-0.5 shrink-0 ${variant.iconColor}`} />
            <p className="flex-1 text-sm font-medium leading-6">{toast.message}</p>
            <button
              type="button"
              onClick={() => setToasts((currentToasts) => currentToasts.filter((item) => item.id !== toast.id))}
              className="rounded-full p-1 text-slate-500 transition hover:bg-white/70 hover:text-slate-700"
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastViewport;
