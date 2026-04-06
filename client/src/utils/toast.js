const TOAST_EVENT_NAME = 'shophub:toast';

const emitToast = (type, message, duration = 3500) => {
  if (typeof window === 'undefined') {
    return;
  }

  const normalizedMessage = typeof message === 'string' ? message : 'Something went wrong';

  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT_NAME, {
      detail: {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        type,
        message: normalizedMessage,
        duration
      }
    })
  );
};

export const toast = {
  success: (message, duration) => emitToast('success', message, duration),
  error: (message, duration = 4500) => emitToast('error', message, duration),
  info: (message, duration) => emitToast('info', message, duration)
};

export { TOAST_EVENT_NAME };
