const {Model, DataTypes} = require('sequelize');

class Persona extends Model{
    static config(sequelize){
        return{
            sequelize,
            tableName: 'persona',
            modelName: 'Persona',
            schema: 'fcc_historiaclinica_p1',
            timestamps: false,
        }
    }

    static associate(models){
        Persona.belongsTo(models.TipoPersona,{
            foreignKey:'id_tipo_persona',
            as: 'tipo_persona_persona'
        });
        Persona.belongsToMany(models.Interracion,{
            through: models.PersonaInteraccion,
            foreignKey: 'interaccion_id',
            otherKey: 'persona_id',
            as: 'personasAsociadas',
        })
    }
}

const PersonaSchema = {
    id_persona:{
        allownull: false,
        primaryKey: true,
        type: DataTypes.BIGINT,
        autoIncrement: true
    },
    nombre_persona:{
        type: DataTypes.STRING(40),
        allownull: true
    },
    apellido_persona:{
        type: DataTypes.STRING(40),
        allownull: true
    },
    correo_persona:{
        type: DataTypes.STRING(100),
        allownull: true
    },
    telefono_persona:{
        type: DataTypes.STRING(20),
        allownull: true
    },
    estado_persona:{
        type: DataTypes.STRING(15),
        allownull: true
    }
}

module.exports={Persona, PersonaSchema}
