import api from "../api/axios";


export const obtenerVacantes = async (signal) => {
  const response = await api.get("/vacancies", { signal });
  const vacancies = response.data?.data;

  if (!Array.isArray(vacancies)) {
    throw new Error("La respuesta del servidor no contiene una lista de vacantes.");
  }

  return vacancies;
};

export const obtenerVacantePorId = async (id) => {
  const response = await api.get(`/vacantes/${id}`);
  return response.data;
};

export const crearVacante = async (data) => {
  const response = await api.post("/vacantes", data);
  return response.data;
};

export const actualizarVacante = async (id, data) => {
  const response = await api.put(`/vacantes/${id}`, data);
  return response.data;
};

export const eliminarVacante = async (id) => {
  const response = await api.delete(`/vacantes/${id}`);
  return response.data;
};
