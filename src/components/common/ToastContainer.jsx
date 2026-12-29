'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="dg-toast-stack" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : CheckCircle2;
          return (
            <motion.div
              key={toast.id}
              className={`dg-toast ${
                toast.type === 'error'
                  ? 'dg-toast-error'
                  : toast.type === 'info'
                  ? 'dg-toast-info'
                  : ''
              }`}
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              role="status"
            >
              <Icon size={18} className="flex-shrink-0 mt-1" />
              <span>{toast.message}</span>
              <button
                type="button"
                className="dg-toast-close"
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
