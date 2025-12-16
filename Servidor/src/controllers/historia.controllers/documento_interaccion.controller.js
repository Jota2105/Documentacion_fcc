// src/controllers/historia.controllers/documento_interaccion.controller.js
const DocumentoInteraccionService = require('../../services/historia.services/documento_interaccion.service');
const service = new DocumentoInteraccionService();

const getByInteraccion = async (req, res) => {
  try {
    const { interaccionId } = req.params;
    const docs = await service.findByInteraccion(interaccionId);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createForInteraccion = async (req, res) => {
  try {
    const { interaccionId } = req.params;
    const file = req.file; // viene de multer
    const { descripcion } = req.body;

    const doc = await service.createForInteraccion(interaccionId, {
      nombre_original: file.originalname,
      ruta_archivo: file.path,
      tipo_mime: file.mimetype,
      tamanio_bytes: file.size,
      descripcion,
    });

    res.json({ success: true, data: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getByInteraccion, createForInteraccion };
