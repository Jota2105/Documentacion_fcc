import axios from 'axios';
import { API_URL } from './apiConfig';

const getPersonas = () => {
  return axios.get(`${API_URL}/persona/`);
}

const createPersona = (persona) =>{
    return axios.post(`${API_URL}/persona/`, persona);
}

const servicioPersonas = {
  getPersonas,
  createPersona,
}

export default servicioPersonas
