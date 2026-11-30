import React from 'react';

export default function AdminJobEmptyState({ onCreate }) {
  return (
    <div className="bg-[var(--color-surface)] border border-dashed border-[var(--color-border-strong)] rounded-[var(--radius-card)] p-12 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center mb-4">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      </div>
      <h3 className="text-[var(--font-size-headline-sm)] font-bold text-[var(--color-text-primary)] mb-2">
        Aún no tienes vacantes registradas
      </h3>
      <p className="text-[var(--font-size-body-md)] text-[var(--color-text-muted)] mb-6 max-w-md">
        Cuando publiques tu primera vacante aparecerá aquí. Podrás gestionar su estado, editarla o eliminarla.
      </p>
      <button
        onClick={onCreate}
        className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-[var(--radius-button)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
      >
        + Publicar nueva vacante
      </button>
    </div>
  );
}