import { useEffect, useRef } from "react";
import Close from "@mui/icons-material/Close";
import Verified from "@mui/icons-material/Verified";
import WorkOutline from "@mui/icons-material/WorkOutlineOutlined";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PaymentsOutlined from "@mui/icons-material/PaymentsOutlined";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import PersonOutline from "@mui/icons-material/PersonOutlineOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import LanguageOutlined from "@mui/icons-material/LanguageOutlined";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";
import WorkOffOutlined from "@mui/icons-material/WorkOffOutlined";

import {
  Section,
  KeyDetail,
  CheckItem,
  BulletItem,
  ContactRow,
  bodyTextStyle,
  getIconSize,
} from "./VacanciesAtoms.jsx";

const baseButton =
  "inline-flex h-[var(--button-height-default)] w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-button)] px-[var(--button-padding-x)] sm:h-[var(--button-height-compact)] sm:w-auto " +
  "text-[length:var(--button-font-size)] font-[number:var(--button-font-weight)] tracking-[var(--letter-spacing-label-md)] " +
  "transition-colors duration-150 ease-in-out " +
  "focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]";

const secondaryButton = `${baseButton} border border-[color:var(--button-secondary-border)] bg-[var(--button-secondary-bg)] text-[color:var(--button-secondary-text)] hover:bg-[var(--button-secondary-hover)]`;
const primaryButton = `${baseButton} bg-[var(--button-primary-bg)] text-[color:var(--button-primary-text)] hover:bg-[var(--button-primary-hover)] active:bg-[var(--button-primary-active)]`;

function UnavailableState() {
  return (
    <div
      role="status"
      className="flex flex-col items-center px-[var(--spacing-2)] py-[var(--spacing-8)] text-center"
    >
      <span className="flex size-14 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-neutral-light)] text-[color:var(--color-neutral)]">
        <WorkOffOutlined sx={getIconSize(1.75)} aria-hidden="true" />
      </span>
      <h3 className="mt-[var(--spacing-4)] text-[length:var(--font-size-headline-sm)] leading-[var(--line-height-headline-sm)] font-[number:var(--font-weight-bold)] tracking-[var(--letter-spacing-headline-sm)] text-[color:var(--color-text-primary)]">
        Esta vacante ya no está disponible
      </h3>
      <p className={`mt-[var(--spacing-2)] max-w-sm ${bodyTextStyle}`}>
        Es posible que la empresa la haya cerrado o retirado. Vuelve al listado
        para ver otras vacantes que sí están abiertas.
      </p>
    </div>
  );
}

function getListText(item) {
  if (typeof item === "string" || typeof item === "number") return item;
  return item?.text ?? item?.descripcion ?? item?.nombre ?? "";
}

// Simple and clear component definition using standard props
export default function VacanteModal({
  open,
  vacante,
  onVolver,
  onPostular,
}) {
  const dialogRef = useRef(null);

  const isOpen = open !== undefined ? open : true;
  const vacancy = vacante;
  const isUnavailable =
    !vacancy ||
    vacancy.isAvailable === false ||
    vacancy.disponible === false;
  const contact = vacancy?.contact ?? vacancy?.contacto;
  const company =
    vacancy?.company ??
    vacancy?.companyName ??
    vacancy?.empresa ??
    (typeof contact === "string"
      ? contact
      : contact?.name ?? contact?.nombre);
  const description = vacancy?.description ?? vacancy?.descripcion;
  const responsibilities = Array.isArray(vacancy?.responsibilities)
    ? vacancy.responsibilities
    : Array.isArray(vacancy?.responsabilidades)
      ? vacancy.responsabilidades
      : [];
  const requirements = Array.isArray(vacancy?.requirements)
    ? vacancy.requirements
    : Array.isArray(vacancy?.requisitos)
      ? vacancy.requisitos
      : [];
  const benefits = Array.isArray(vacancy?.benefits)
    ? vacancy.benefits
    : Array.isArray(vacancy?.beneficios)
      ? vacancy.beneficios
      : [];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onVolver) {
        onVolver();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (dialogRef.current) {
      dialogRef.current.focus();
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onVolver]);

  if (!isOpen) return null;

  const contactList = [];
  if (typeof contact === "string" && contact.trim()) {
    contactList.push({
      icon: PersonOutline,
      label: "Contacto",
      value: contact,
    });
  }
  const contactName =
    contact &&
    typeof contact === "object" &&
    (contact.name ?? contact.nombre);
  const contactEmail =
    contact &&
    typeof contact === "object" &&
    (contact.email ?? contact.correo);
  const contactPhone =
    contact &&
    typeof contact === "object" &&
    (contact.phone ?? contact.telefono);
  const contactWebsite =
    contact &&
    typeof contact === "object" &&
    (contact.website ?? contact.sitio_web);

  if (contactName) {
    contactList.push({
      icon: PersonOutline,
      label: "Contacto",
      value: contactName,
    });
  }
  if (contactEmail) {
    contactList.push({
      icon: EmailOutlined,
      label: "Correo",
      value: contactEmail,
      href: `mailto:${contactEmail}`,
    });
  }
  if (contactPhone) {
    contactList.push({
      icon: PhoneOutlined,
      label: "Teléfono",
      value: contactPhone,
      href: `tel:${String(contactPhone).replace(/\s/g, "")}`,
    });
  }
  if (contactWebsite) {
    contactList.push({
      icon: LanguageOutlined,
      label: "Sitio web",
      value: contactWebsite,
      href: contactWebsite,
      isExternal: true,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[var(--z-index-modal)] flex items-stretch justify-center sm:items-center sm:p-[var(--spacing-4)]"
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-[var(--overlay-bg)] backdrop-blur-[var(--overlay-blur)]"
        onClick={onVolver}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vacante-titulo"
        className="relative flex h-full w-full flex-col overflow-hidden bg-[var(--color-surface)] shadow-[var(--shadow-modal)] focus:outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:rounded-[var(--radius-modal)]"
      >
        <header className="flex items-start justify-between gap-[var(--spacing-4)] border-b border-[color:var(--color-border)] px-[var(--spacing-4)] py-[var(--spacing-4)] sm:px-[var(--spacing-6)] sm:py-[var(--spacing-5)]">
          <div className="min-w-0">
            <h2
              id="vacante-titulo"
              className="text-[length:var(--font-size-headline-sm)] leading-[var(--line-height-headline-sm)] font-[number:var(--font-weight-bold)] tracking-[var(--letter-spacing-headline-md)] break-words text-[color:var(--color-text-primary)] sm:text-[length:var(--font-size-headline-md)] sm:leading-[var(--line-height-headline-md)]"
            >
              {isUnavailable
                ? "Vacante no disponible"
                : vacancy.title ?? vacancy.nombre ?? "Detalles de la vacante"}
            </h2>

            {!isUnavailable && (
              <div className="mt-[var(--spacing-1)] flex flex-wrap items-center gap-x-[var(--spacing-2)] text-[length:var(--font-size-body-sm)] leading-[var(--line-height-body-sm)]">
                <span className="font-[number:var(--font-weight-medium)] text-[color:var(--color-text-secondary)]">
                  {company}
                </span>
                {vacancy.isVerified && (
                  <Verified
                    sx={getIconSize(1)}
                    className="text-[color:var(--color-primary)]"
                    titleAccess="Empresa verificada"
                  />
                )}
                {vacancy.postedDate && (
                  <>
                    <span
                      className="size-1 rounded-[var(--radius-full)] bg-[var(--color-border-strong)]"
                      aria-hidden="true"
                    />
                    <span className="text-[length:var(--font-size-label-sm)] text-[color:var(--color-text-muted)]">
                      {vacancy.postedDate}
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onVolver}
            aria-label="Cerrar y volver al listado"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-default)] text-[color:var(--color-text-muted)] transition-colors duration-150 ease-in-out hover:bg-[var(--color-surface-subtle)] hover:text-[color:var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] sm:size-8"
          >
            <Close sx={getIconSize(1.25)} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-[var(--spacing-4)] py-[var(--spacing-5)] sm:px-[var(--spacing-6)] sm:py-[var(--spacing-6)]">
          {isUnavailable ? (
            <UnavailableState />
          ) : (
            <div className="space-y-[var(--spacing-6)]">
              <dl className="grid grid-cols-1 gap-[var(--spacing-3)] sm:grid-cols-3">
                <KeyDetail
                  icon={WorkOutline}
                  label="Tipo de contrato"
                  value={
                    vacancy.contractType ??
                    vacancy.tipo_empleo ??
                    vacancy.employmentType
                  }
                />
                <KeyDetail
                  icon={LocationOnOutlined}
                  label="Ubicación"
                  value={vacancy.location ?? vacancy.ubicacion}
                />
                <KeyDetail
                  icon={PaymentsOutlined}
                  label="Sueldo"
                  value={vacancy.salary ?? vacancy.sueldo}
                />
              </dl>

              {description && (
                <Section title="Descripción del puesto">
                  <p className={bodyTextStyle}>
                    {typeof description === "string" ? (
                      description
                    ) : (
                      <>
                        {description.beforeText ?? description.before_text}
                        <strong className="font-[number:var(--font-weight-bold)] text-[color:var(--color-text-primary)]">
                          {description.highlightText ??
                            description.highlight_text}
                        </strong>
                        {description.afterText ??
                          description.after_text ??
                          description.text}
                      </>
                    )}
                  </p>
                </Section>
              )}

              {responsibilities.length > 0 && (
                <Section title="Responsabilidades clave">
                  <ul className="space-y-[var(--spacing-2)]">
                    {responsibilities.map((item, index) => (
                      <CheckItem key={index} text={getListText(item)} />
                    ))}
                  </ul>
                </Section>
              )}

              {requirements.length > 0 && (
                <Section title="Requisitos indispensables">
                  <ul className="space-y-[var(--spacing-2)]">
                    {requirements.map((item, index) => (
                      <BulletItem key={index} text={getListText(item)} />
                    ))}
                  </ul>
                </Section>
              )}

              {benefits.length > 0 && (
                <Section title="Beneficios del equipo">
                  <ul className="space-y-[var(--spacing-2)]">
                    {benefits.map((benefit, index) => (
                      <BulletItem
                        key={benefit.id ?? index}
                        text={getListText(benefit)}
                      />
                    ))}
                  </ul>
                </Section>
              )}

              <Section title="Datos de contacto">
                {contactList.length > 0 ? (
                  <ul className="space-y-[var(--spacing-2)]">
                    {contactList.map((row) => (
                      <ContactRow
                        key={row.label}
                        icon={row.icon}
                        label={row.label}
                        value={row.value}
                        href={row.href}
                        isExternal={row.isExternal}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className={bodyTextStyle}>
                    La empresa no publicó datos de contacto para esta vacante.
                  </p>
                )}
              </Section>
            </div>
          )}
        </div>

        <footer className="flex flex-col-reverse gap-[var(--spacing-3)] border-t border-[color:var(--color-border)] bg-[var(--color-background)] px-[var(--spacing-4)] py-[var(--spacing-4)] sm:flex-row sm:items-center sm:justify-end sm:px-[var(--spacing-6)]">
          <button
            type="button"
            onClick={onVolver}
            className={secondaryButton}
          >
            <ArrowBack sx={getIconSize(1)} aria-hidden="true" />
            Volver al listado
          </button>

          {!isUnavailable && (
            <button
              type="button"
              onClick={onPostular}
              className={primaryButton}
            >
              Postularme a esta vacante
              <ArrowForward sx={getIconSize(1)} aria-hidden="true" />
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
