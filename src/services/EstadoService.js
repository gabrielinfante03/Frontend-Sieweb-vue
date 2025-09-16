import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const listar = () => axios.get(`${API_URL}/listar`);

export const registrar = (estado) => axios.post(`${API_URL}/registrar`, estado);

export const eliminar = (id) => axios.delete(`${API_URL}/eliminar/${id}`)