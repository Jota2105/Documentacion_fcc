// src/models/documento_interaccion.model.js
const { Model, DataTypes } = require('sequelize');

class DocumentoInteraccion extends Model {
  static config(sequelize) {
    return {
      sequelize,
      tableName: 'documento_interaccion',
      modelName: 'DocumentoInteraccion',
      schema: 'fcc_historiaclinica_p1',
      timestamps: false,
    };
  }

  static associate(models) {
    DocumentoInteraccion.belongsTo(models.Interaccion, {
      foreignKey: 'interaccion_id',
      as: 'interaccion',
    });
  }
}

const DocumentoInteraccionSchema = {
  id_documento: {
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    type: DataTypes.BIGINT,
  },
  interaccion_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    references: {
      model: 'interaccion',
      key: 'id_interaccion',
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  },
  nombre_original: {
    type: DataTypes.STRING(250),
    allowNull: false,
  },
  ruta_archivo: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  tipo_mime: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  tamanio_bytes: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  version: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  descripcion: {
    type: DataTypes.STRING(250),
    allowNull: true,
  },
  fecha_carga: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  usuario_carga: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  estado: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'ACTIVO',
  },
};

module.exports = { DocumentoInteraccion, DocumentoInteraccionSchema };
