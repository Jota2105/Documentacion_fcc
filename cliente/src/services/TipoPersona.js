import axios from "axios";
import { API_URL } from "./apiConfig";

const getTipoPersonas = () => {
  return axios.get(`${API_URL}/tipopersona`)
}

const servicioTipoPersona = {
  getTipoPersonas
}

export default servicioTipoPersona
