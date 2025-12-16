
import './App.css'
import VistaPersona from './modules/persona/views/VistaPersona'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TablaPersona from './modules/persona/components/TablaPersona'
import FormularioPersona from './modules/persona/components/FormularioPersona'
import Inicio from './modules/persona/views/Inicio'
import DocumentManager from "./modules/interacciones/DocumentManager";

function App() {
  

return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Inicio />} />
        <Route path='/tabla' element={<TablaPersona />} />        
        <Route path='/formulario' element={<FormularioPersona />} />
        <Route path='/documento' element={<DocumentManager />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
