'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert({tableName: 'tipo_persona', schema: 'fcc_historiaclinica_p1' }, [
      { nombre_tipo_persona: 'Beneficiario'  },
      { nombre_tipo_persona: 'Voluntario'  },
      { nombre_tipo_persona: 'Donante'  },
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete({tableName: 'tipo_persona', schema: 'fcc_historiaclinica_p1' }, null, {});
  }
};