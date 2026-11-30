import React from 'react';

export default function AdminStatusBadge({ status }) {
  const isActive = status === 'activa';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--badge-radius)] text-[var(--badge-font-size)] font-semibold ${
        isActive
          ? 'bg-[var(--badge-success-bg)] text-[var(--badge-success-text)]'
          : 'bg-[var(--badge-neutral-bg)] text-[var(--badge-neutral-text)]'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isActive ? 'bg-[var(--color-success)]' : 'bg-[var(--color-neutral)]'
        }`}
      />
      {isActive ? 'Activa' : 'Inactiva'}
    </span>
  );
}