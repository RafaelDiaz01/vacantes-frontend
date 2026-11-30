import React from 'react';

export default function DeleteConfirmModal({ job, onCancel, onConfirm }) {
  if (!job) return null;

  return (
    <div
      className="fixed inset-0 z-[var(--z-index-modal)] flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--overlay-bg)' }}
    >
      <div className="bg-[var(--color-surface)] rounded-[var(--radius-modal)] shadow-[var(--shadow-modal)] max-w-md w-full p-6">
        <h3 className="text-[var(--font-size-headline-sm)] font-bold text-[var(--color-text-primary)] mb-2">
          ¿Eliminar vacante?
        </h3>
        <p className="text-[var(--font-size-body-md)] text-[var(--color-text-muted)] mb-6">
          Vas a eliminar <strong className="text-[var(--color-text-primary)]">{job.title}</strong>. Esta acción no se puede deshacer.
        </p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-[var(--color-text-primary)] px-5 py-2 rounded-[var(--radius-default)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-surface-hover)] transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="bg-[var(--color-error)] text-white px-5 py-2 rounded-[var(--radius-default)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-error-hover)] transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}