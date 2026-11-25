import React from 'react';
import { CheckCircle, Info, AlertCircle, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let Icon = CheckCircle;
        let borderClass = 'border-aqua-500/40 text-aqua-400';
        if (toast.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-rose-500/40 text-rose-400';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderClass = 'border-blue-500/40 text-blue-400';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl bg-navy-950/95 border ${borderClass} shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 animate-fadeIn`}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 flex-shrink-0" />
              <p className="text-xs font-semibold text-white leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
