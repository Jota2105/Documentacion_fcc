import { Box, Typography, TextField, Button, Select } from "@mui/material"
import { useState } from "react";
import { useNavigate} from 'react-router-dom';
import servicioPersonas from "../../../services/PersonaService";
import servicioTipoPersona from "../../../services/TipoPersona";
import { useEffect } from "react";

const FormularioPersona = () => {

  const [nombre, setNombre] = useState([]);
  const [apellido, setApellido] = useState([]);
  const [telefono, setTelefono] = useState([]);
  const [correo, setCorreo] = useState([]);
  const [estado, setEstado] = useState([]);
  const [id_tipo_persona, setId_tipo_persona] = useState('');
  const [tipoPersona, setTipoPersona] = useState([])
  const navigate = useNavigate();

  
  const persona = {
    nombre_persona: nombre,
    apellido_persona: apellido,
    correo_persona: correo,
    telefono_persona: telefono,
    estado_persona: estado,
    id_tipo_persona: id_tipo_persona
  }

  const fetchTipoPersonas = async () =>{
        try{
            const response = await servicioTipoPersona.getTipoPersonas();
            setTipoPersona(response.data)

        } catch (error){
            console.error("Error al obtener personas:", error)
        }
    }

    useEffect(()=>{
        fetchTipoPersonas();

    },[]);

  const handleSubmit = async () => {
    event.preventDefault();
    
      await servicioPersonas.createPersona(persona);
      navigate('/tabla')
    
    }


  

  return (
    
      <Box>
        <Typography>Agregar Persona</Typography>
        <form onSubmit={handleSubmit}>
      
          <TextField
            label="Nombre"            
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <br></br>

          <TextField
            label="Apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
          <br></br>

          <TextField
            label="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <br></br>

          <TextField
            label="Telefono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
          <br></br>

          <TextField
            label="Estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          />
          <br></br>

          <select
            value={id_tipo_persona}
            onChange={(e) => setId_tipo_persona(e.target.value)}
          >
              <option value=''>Seleccione tipo Usuario</option>
              {tipoPersona.map((tipo) => (
                <option
                    key={tipo.id_tipo_persona}
                    value={tipo.id_tipo_persona}>{tipo.nombre_tipo_persona}</option>
                ))}
          </select>


          
          
          <br></br>
          <Button type="submit">Crear</Button>



        </form>
      </Box>

    
  )}


export default FormularioPersona
