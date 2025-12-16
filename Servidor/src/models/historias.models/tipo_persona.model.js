const {Model, DataTypes} = require('sequelize');

class TipoPersona extends Model{
    static config(sequelize){
        return{
            sequelize,
            tableName: 'tipo_persona',
            modelName: 'TipoPersona',
            schema: 'fcc_historiaclinica_p1',
            timestamps: false,
        }
    }

    static associate(models){
        TipoPersona.hasMany(models.Persona,{
            foreignKey: 'id_tipo_persona',
            as:'tipo_persona_persona'
        })
    }
}

const TipoPersonaSchema = {
    id_tipo_persona:{
        allownull: false,
        primaryKey: true,
        type: DataTypes.BIGINT,
        autoIncrement: true
    },
    nombre_tipo_persona:{
        type: DataTypes.STRING(40),
        allownull: true
    },
}

module.exports={TipoPersona, TipoPersonaSchema}