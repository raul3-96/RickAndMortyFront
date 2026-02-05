export const EMPTY_FILTERS = {
  name: "",
  status: "",
  species: "",
  type: "",
  gender: "",
};

export const FILTER_CONFIG = {
  name: {
    type: "input",
    placeholder: "Nombre",
  },
  status: {
    type: "select",
    placeholder: "Estado",
    options: [
      { value: "", label: "Estado" },
      { value: "alive", label: "Vivo" },
      { value: "dead", label: "Muerto" },
      { value: "unknown", label: "Desconocido" },
    ],
  },
  species: {
    type: "input",
    placeholder: "Especie",
  },
  type: {
    type: "input",
    placeholder: "Tipo",
  },
  gender: {
    type: "select",
    placeholder: "Género",
    options: [
      { value: "", label: "Género" },
      { value: "female", label: "Femenino" },
      { value: "male", label: "Masculino" },
      { value: "genderless", label: "Sin género" },
      { value: "unknown", label: "Desconocido" },
    ],
  },
};
