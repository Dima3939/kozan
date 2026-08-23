export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
  durationMs?: number;
}

export const useToast = () => {
  const toasts = useState<ToastMessage[]>('kozan_toasts', () => []);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = {
      id,
      durationMs: 3500,
      ...toast
    };

    toasts.value.push(newToast);

    if (process.client) {
      setTimeout(() => {
        removeToast(id);
      }, newToast.durationMs);
    }
  };

  const removeToast = (id: string) => {
    const index = toasts.value.findIndex(t => t.id === id);
    if (index > -1) {
      toasts.value.splice(index, 1);
    }
  };

  const success = (title: string, message?: string) => addToast({ type: 'success', title, message });
  const info = (title: string, message?: string) => addToast({ type: 'info', title, message });
  const error = (title: string, message?: string) => addToast({ type: 'error', title, message });

  return {
    toasts,
    addToast,
    removeToast,
    success,
    info,
    error
  };
};
