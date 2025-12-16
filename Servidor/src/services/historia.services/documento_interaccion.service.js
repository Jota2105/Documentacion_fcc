// src/services/historia.services/documento_interaccion.service.js
const { models } = require('../../lib/sequelize');

class DocumentoInteraccionService {
  async findByInteraccion(interaccionId) {
    return await models.DocumentoInteraccion.findAll({
      where: { interaccion_id: interaccionId },
    });
  }

  async createForInteraccion(interaccionId, data) {
    return await models.DocumentoInteraccion.create({
      interaccion_id: interaccionId,
      ...data,
    });
  }

  async delete(id) {
    const doc = await models.DocumentoInteraccion.findByPk(id);
    if (!doc) return null;
    await doc.destroy();
    return { deleted: true };
  }
}

module.exports = DocumentoInteraccionService;
