import JobCard from "./JobCard.jsx";

/**
 * Renders a list of job cards.
 * @returns {JSX.Element} - The rendered job list.
 */
export default function JobList({
  vacancies = [],
  isLoading = false,
  error = "",
}) {
  const vacancyCount = vacancies.length;

  return (
    <section className="w-full mx-auto px-[var(--layout-margin)] pb-16 pt-4">
      <div className="flex justify-between items-end mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-[var(--font-size-headline-md)] font-bold text-[var(--color-text-primary)]">
            Ofertas de Empleo Disponibles
          </h2>
          <span className="bg-[var(--color-primary-light)] text-[var(--color-primary-hover)] px-2.5 py-0.5 rounded-[var(--badge-radius)] text-[var(--badge-font-size)] font-bold">
            {isLoading
              ? "Cargando..."
              : error
                ? "No disponible"
                : `${vacancyCount} ${vacancyCount === 1 ? "vacante" : "vacantes"}`}
          </span>
        </div>
        <div className="text-[var(--font-size-label-sm)] text-[var(--color-text-muted)]">
          {isLoading
            ? "Cargando vacantes..."
            : error
              ? "No se pudieron cargar los resultados"
              : `Mostrando ${vacancyCount} ${vacancyCount === 1 ? "resultado" : "resultados"}`}
        </div>
      </div>

      <div className="flex flex-col gap-3 mb-8">
        {isLoading ? (
          <p role="status" className="text-[var(--color-text-tertiary)]">
            Cargando vacantes...
          </p>
        ) : error ? (
          <p role="alert" className="text-[var(--color-error)]">
            {error}
          </p>
        ) : vacancyCount === 0 ? (
          <p role="status" className="text-[var(--color-text-tertiary)]">
            No hay vacantes disponibles por el momento.
          </p>
        ) : (
          vacancies.map((vacancy) => {
            return (
              <JobCard
                key={vacancy.id}
                title={vacancy.nombre ?? "Título no especificado"}
                contact={vacancy.contacto ?? "Contacto no especificado"}
                location={vacancy.ubicacion ?? "Ubicación no especificada"}
                type={vacancy.tipo_empleo}
                salary={vacancy.sueldo}
                description={vacancy.descripcion}
              />
            );
          })
        )}
      </div>
    </section>
  );
}
