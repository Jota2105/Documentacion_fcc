import {Box, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody} from '@mui/material';
import React, { useEffect, useState } from 'react';
import servicioPersonas from '../../../services/PersonaService';
import servicioTipoPersona from '../../../services/TipoPersona';

const TablaPersona = () =>{

    const [personas, setPersonas] = useState([]);
    const [tipoPersona, setTipoPersonas] = useState([]);

    const fetchPersonas = async () =>{
        try{
            const response = await servicioPersonas.getPersonas();
            setPersonas(response.data)

        } catch (error){
            console.error("Error al obtener personas:", error)
        }
    }

    const fetchTipoPersonas = async () =>{
        try{
            const response = await servicioTipoPersona.getTipoPersonas();
            setTipoPersonas(response.data)

        } catch (error){
            console.error("Error al obtener personas:", error)
        }
    }

    const obtenerTipoPersona = (id_tipo_persona) => {
        const tipo = tipoPersona.find(tipoP => tipoP.id_tipo_persona === idTipoPersona )
        return tipo ? tipo.nombre_tipo_persona : "Desconocido";
        }
    


    useEffect(() => {
        fetchPersonas();
        fetchTipoPersonas();
    }, []);    
    
    
    return (
        <Box>
            <Typography> Tabla Persona</Typography>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            
                            <TableCell>Nombre</TableCell>
                            <TableCell>Apellido</TableCell>
                            <TableCell>Correo</TableCell>
                            <TableCell>Telefono</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell>Tipo persona</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {personas.map((persona)=>(
                            <React.Fragment key={persona.id_persona}>
                                <TableRow>
                                    
                                    <TableCell>{persona.nombre_persona}</TableCell>
                                    <TableCell>{persona.apellido_persona}</TableCell>
                                    <TableCell>{persona.correo_persona}</TableCell>
                                    <TableCell>{persona.telefono_persona}</TableCell>
                                    <TableCell>{persona.estado_persona}</TableCell>
                                    <TableCell>{persona.id_tipo_persona}</TableCell>             
                                </TableRow>
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    )
}

export default TablaPersona