const setupHistoriaClinicaModels = require('./historias.models');

function setupModels(sequelize){
    setupHistoriaClinicaModels(sequelize);
}

module.exports = setupModels;
