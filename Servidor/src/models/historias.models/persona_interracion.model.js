const { Model, DataTypes } = require('sequelize');

class PersonaInteraccion extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'persona_interaccion',
            modelName: 'PersonaInteraccion',
            schema: 'fcc_historiaclinica_p1',
            timestamps: true, // Enable timestamps for the join table
        };
    }
}

const PersonaInteraccionSchema = {
    id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
    },
    persona_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
            model: 'persona',
            key: 'id_persona',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
};

module.exports = { PersonaInteraccion, PersonaInteraccionSchema };
