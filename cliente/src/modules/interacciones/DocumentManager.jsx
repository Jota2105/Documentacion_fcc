
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5001/api/fcc"; 

export default function DocumentManager() {
  const [interacciones, setInteracciones] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/interaccion`) 
      .then(r => r.json())
      .then(setInteracciones);
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    fetch(`${API_URL}/interaccion/${selectedId}/documentos`)
      .then(r => r.json())
      .then(setDocs);
  }, [selectedId]);

  const handleUpload = async e => {
    e.preventDefault();
    if (!file || !selectedId) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("descripcion", descripcion);

    await fetch(`${API_URL}/interaccion/${selectedId}/documentos`, {
      method: "POST",
      body: formData,
    });
    
    const res = await fetch(`${API_URL}/interaccion/${selectedId}/documentos`);
    setDocs(await res.json());
    setFile(null);
    setDescripcion("");
  };

  return (
    <div>
      <h2>Gestor de Documentos</h2>

      <select
        value={selectedId || ""}
        onChange={e => setSelectedId(e.target.value)}
      >
        <option value="">Seleccione una interacción</option>
        {interacciones.map(i => (
          <option key={i.id_interaccion} value={i.id_interaccion}>
            {i.descripcion_interaccion}
          </option>
        ))}
      </select>

      {selectedId && (
        <>
          <h3>Documentos</h3>
          <ul>
            {docs.map(d => (
              <li key={d.id_documento}>
                {d.nombre_original} - {d.tipo_mime}
              </li>
            ))}
          </ul>

          <form onSubmit={handleUpload}>
            <input
              type="file"
              onChange={e => setFile(e.target.files[0])}
              required
            />
            <input
              type="text"
              placeholder="Descripción"
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
            />
            <button type="submit">Subir</button>
          </form>
        </>
      )}
    </div>
  );
}
