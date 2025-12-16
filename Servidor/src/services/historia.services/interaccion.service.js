const { models } = require('../../lib/sequelize');

class InteraccionService {
  async find() {
    return await models.Interaccion.findAll();
  }
}

module.exports = InteraccionService;
