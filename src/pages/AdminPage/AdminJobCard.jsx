import React from 'react';
import AdminStatusBadge from './AdminStatusBadge';

export default function AdminJobCard({
  title,
  company,
  location,
  type,
  salary,
  logoColor,
  status,
  applicants,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-[var(--shadow-hover)] transition-shadow">

      {/* Info principal */}
      <div className="flex gap-4 items-start w-full md:w-auto">
        <div
          className={`w-[var(--company-logo-size)] h-[var(--company-logo-size)] rounded-[var(--company-logo-radius)] flex items-center justify-center text-white font-bold text-lg shrink-0 ${logoColor}`}
        >
          {company.charAt(0)}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-[var(--font-size-headline-sm)] font-bold text-[var(--color-text-primary)]">
              {title}
            </h3>
            <AdminStatusBadge status={status} />
          </div>
          <p className="text-[var(--font-size-label-md)] text-[var(--color-text-tertiary)] mb-3">
            {company} · {applicants} postulantes
          </p>

          <div className="flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] rounded-[var(--badge-radius)] text-[var(--badge-font-size)] font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {location}
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)] rounded-[var(--badge-radius)] text-[var(--badge-font-size)] font-medium">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              {type}
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-primary-light)] text-[var(--color-primary-hover)] rounded-[var(--badge-radius)] text-[var(--badge-font-size)] font-semibold">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              {salary}
            </span>
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto shrink-0">
        <button
          onClick={onEdit}
          className="flex-1 md:flex-none bg-[var(--color-primary)] text-white px-6 py-2 rounded-[var(--radius-default)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
        >
          Editar
        </button>

        <button
          onClick={onToggleStatus}
          className="flex-1 md:flex-none bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-[var(--color-text-primary)] px-6 py-2 rounded-[var(--radius-default)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-surface-hover)] transition-colors"
        >
          {status === 'activa' ? 'Desactivar' : 'Activar'}
        </button>

        <button
          onClick={onDelete}
          className="flex-1 md:flex-none bg-[var(--color-error-light)] border border-[var(--color-error-border)] text-[var(--color-error)] px-6 py-2 rounded-[var(--radius-default)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-error)] hover:text-white transition-colors"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}