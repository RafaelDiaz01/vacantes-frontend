import React, { useMemo, useState } from 'react';
import AdminJobCard from './AdminJobCard';
import AdminJobEmptyState from './AdminJobEmptyState';
import AdminJobFilters from './AdminJobFilters';
import DeleteConfirmModal from './DeleteConfirmModal';
import Pagination from '../../components/VacanciesPage/JobMain/Pagination.jsx'; // reutilizamos el original

export default function AdminJobList({ jobs, onEdit, onDelete, onToggleStatus, onCreate }) {
  const [filter, setFilter] = useState('all');
  const [jobToDelete, setJobToDelete] = useState(null);

  const counts = useMemo(
    () => ({
      all: jobs.length,
      activa: jobs.filter((j) => j.status === 'activa').length,
      inactiva: jobs.filter((j) => j.status === 'inactiva').length,
    }),
    [jobs]
  );

  const filteredJobs = useMemo(
    () => (filter === 'all' ? jobs : jobs.filter((j) => j.status === filter)),
    [jobs, filter]
  );

  const handleConfirmDelete = () => {
    if (jobToDelete) {
      onDelete(jobToDelete.id);
      setJobToDelete(null);
    }
  };

  return (
    <section className="max-w-[1280px] w-full mx-auto px-6 pb-16 pt-4">
      {/* Cabecera */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-6">
        <div>
          <h1 className="text-[var(--font-size-headline-lg)] font-bold text-[var(--color-text-primary)] mb-1">
            Mis Vacantes
          </h1>
          <p className="text-[var(--font-size-body-md)] text-[var(--color-text-muted)]">
            Administra tus publicaciones y su estado de visibilidad.
          </p>
        </div>
        <button
          onClick={onCreate}
          className="bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-[var(--radius-button)] text-[var(--font-size-label-md)] font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
        >
          + Publicar nueva vacante
        </button>
      </div>

      {/* Filtros (solo si hay vacantes) */}
      {jobs.length > 0 && (
        <div className="mb-6">
          <AdminJobFilters active={filter} onChange={setFilter} counts={counts} />
        </div>
      )}

      {/* Lista o estado vacío */}
      {jobs.length === 0 ? (
        <AdminJobEmptyState onCreate={onCreate} />
      ) : filteredJobs.length === 0 ? (
        <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-10 text-center">
          <p className="text-[var(--font-size-body-md)] text-[var(--color-text-muted)]">
            No hay vacantes que coincidan con el filtro seleccionado.
          </p>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-3 mb-8">
            {filteredJobs.map((job) => (
              <AdminJobCard
                key={job.id}
                {...job}
                onEdit={() => onEdit(job)}
                onDelete={() => setJobToDelete(job)}
                onToggleStatus={() => onToggleStatus(job.id)}
              />
            ))}
          </div>
          <Pagination />
        </>
      )}

      {/* Modal de confirmación */}
      <DeleteConfirmModal
        job={jobToDelete}
        onCancel={() => setJobToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}