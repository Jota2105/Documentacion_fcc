'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert(
      { 
        tableName: 'persona', 
        schema: 'fcc_historiaclinica_p1' 
      },
      [
        {
          id_persona: 1,
          nombre_persona: 'Juan',
          apellido_persona: 'Albarracín',
          correo_persona: 'juan.albarracin@example.com',
          telefono_persona: '0999999999',
          estado_persona: 'ACTIVO'
        },
        {
          id_persona: 2,
          nombre_persona: 'María',
          apellido_persona: 'García',
          correo_persona: 'maria.garcia@example.com',
          telefono_persona: '0987654321',
          estado_persona: 'INACTIVO'
        },
        {
          id_persona: 3,
          nombre_persona: 'Carlos',
          apellido_persona: 'Mendoza',
          correo_persona: 'carlos.mendoza@example.com',
          telefono_persona: '0971112233',
          estado_persona: 'ACTIVO'
        }
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete(
      { 
        tableName: 'persona', 
        schema: 'fcc_historiaclinica_p1' 
      },
      null,
      {}
    );
  }
};
