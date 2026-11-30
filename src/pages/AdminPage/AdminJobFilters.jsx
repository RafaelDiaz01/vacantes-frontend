import React from 'react';

const FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'activa', label: 'Activas' },
  { key: 'inactiva', label: 'Inactivas' },
];

export default function AdminJobFilters({ active, onChange, counts }) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((f) => {
        const isActive = active === f.key;
        const count = counts?.[f.key] ?? 0;
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`px-4 py-1.5 rounded-[var(--filter-radius)] text-[var(--font-size-label-md)] font-semibold border transition-colors ${
              isActive
                ? 'bg-[var(--filter-bg-active)] text-[var(--filter-text-active)] border-[var(--filter-border-active)]'
                : 'bg-[var(--filter-bg)] text-[var(--filter-text)] border-[var(--filter-border)] hover:border-[var(--color-border-hover)]'
            }`}
          >
            {f.label} <span className="opacity-70">({count})</span>
          </button>
        );
      })}
    </div>
  );
}