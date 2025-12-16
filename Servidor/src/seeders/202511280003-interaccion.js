'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      { tableName: 'interaccion', schema: 'fcc_historiaclinica_p1' },
      [
        {
          id_interaccion: 1,
          descripcion_interaccion: 'Consulta General',
          tipo_interaccion: 'Presencial',
          fecha_inicio_interaccion: new Date('2025-01-10T10:30:00'),
          fecha_fin_interaccion: new Date('2025-01-10T11:00:00'),
          archivo_interaccion: null,
          observciones_interaccion: 'Paciente con síntomas leves.',
          estado_interaccion: 'ACTIVO'
        },
        {
          id_interaccion: 2,
          descripcion_interaccion: 'Control Mensual',
          tipo_interaccion: 'Presencial',
          fecha_inicio_interaccion: new Date('2025-01-12T14:00:00'),
          fecha_fin_interaccion: new Date('2025-01-12T14:30:00'),
          archivo_interaccion: null,
          observciones_interaccion: 'Evolución favorable.',
          estado_interaccion: 'ACTIVO'
        },
        {
          id_interaccion: 3,
          descripcion_interaccion: 'Emergencia',
          tipo_interaccion: 'Urgencia',
          fecha_inicio_interaccion: new Date('2025-01-15T20:45:00'),
          fecha_fin_interaccion: new Date('2025-01-15T21:10:00'),
          archivo_interaccion: null,
          observciones_interaccion: 'Dolor agudo reportado.',
          estado_interaccion: 'ACTIVO'
        }
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      { tableName: 'interaccion', schema: 'fcc_historiaclinica_p1' },
      null,
      {}
    );
  }
};

