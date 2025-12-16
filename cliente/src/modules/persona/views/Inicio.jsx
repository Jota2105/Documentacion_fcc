import { Box } from "@mui/material"
import { useNavigate } from "react-router-dom";

const Inicio = () => {

    const navigate = useNavigate();

    const buttonTabla = () =>{
        navigate('/tabla')
    }

    const buttonFormulario = () =>{
        navigate('/formulario')
    }

    const buttonDocumento = () =>{
      navigate('/documento')
    }

  return(
    <Box>
      <button type="button" onClick={buttonTabla}>
        Tabla
      </button>
      <button type="button" onClick={buttonFormulario}>
        Formulario
      </button>
      <button type="button" onClick={buttonDocumento}>
        Documento
      </button>
    </Box>
  )
}

export default Inicio
