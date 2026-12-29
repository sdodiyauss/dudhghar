'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmationDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Keep It',
  danger = false,
  onConfirm,
  onClose,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="dg-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="dg-modal-panel dg-modal-panel-sm"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dg-confirm-title"
          >
            <button
              type="button"
              className="dg-modal-close"
              onClick={onClose}
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>
            <div
              className="dg-icon-circle mb-3"
              style={{
                backgroundColor: danger ? 'var(--dg-danger-bg)' : 'var(--dg-light-green)',
                color: danger ? 'var(--dg-danger)' : 'var(--dg-primary)',
              }}
            >
              <AlertTriangle size={22} />
            </div>
            <h3 id="dg-confirm-title" className="h4 mb-2">
              {title}
            </h3>
            <p className="text-muted mb-4">{message}</p>
            <div className="d-flex gap-2 justify-content-end flex-wrap">
              <button type="button" className="dg-btn dg-btn-outline dg-btn-sm" onClick={onClose}>
                {cancelLabel}
              </button>
              <button
                type="button"
                className={`dg-btn dg-btn-sm ${danger ? 'dg-btn-danger-soft' : 'dg-btn-primary'}`}
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
