// Email format regex for contact email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic URL pattern for optional company website validation
const URL_REGEX = /^https?:\/\/.+/i;

// Validate required fields and field formats for VacanciesForm
export function validateVacancyForm(formData) {
  const errors = {};

  // Required fields
  if (!formData.title.trim()) {
    errors.title = "El título del puesto es obligatorio.";
  }

  if (!formData.description.trim()) {
    errors.description = "La descripción del puesto es obligatoria.";
  }

  if (!formData.contractType.trim()) {
    errors.contractType = "El tipo de contrato es obligatorio.";
  }

  if (!formData.locationMode.trim()) {
    errors.locationMode = "La ubicación o modalidad es obligatoria.";
  }

  if (!formData.contactEmail.trim()) {
    errors.contactEmail = "El correo electrónico es obligatorio.";
  } else if (!EMAIL_REGEX.test(formData.contactEmail.trim())) {
    errors.contactEmail = "Ingresa un correo electrónico válido.";
  }

  // Optional salary validation (allows numbers or ranges like "15000 - 25000")
  if (formData.salary.trim()) {
    const normalizedSalary = formData.salary.replace(/[\s,-]/g, "");
    if (!/^\d+$/.test(normalizedSalary)) {
      errors.salary = "Ingresa un monto o rango numérico válido.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
