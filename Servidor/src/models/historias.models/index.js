const {Persona, PersonaSchema} = require('./persona.model');
const {TipoPersona, TipoPersonaSchema} = require('./tipo_persona.model');
const {Interaccion, InteraccionSchema} = require('./interaccion.model');
const {PersonaInteraccion, PersonaInteraccionSchema}= require('./persona_interracion.model')
const {DocumentoInteraccion, DocumentoInteraccionSchema } = require('./documento_interaccion.model');

function setupHistoriaClinicaModels (sequelize){
    Persona.init(PersonaSchema, Persona.config(sequelize));
    TipoPersona.init(TipoPersonaSchema, TipoPersona.config(sequelize));
    Interaccion.init(InteraccionSchema, Interaccion.config(sequelize));
    PersonaInteraccion.init(PersonaInteraccionSchema, PersonaInteraccion.config(sequelize))
    DocumentoInteraccion.init(DocumentoInteraccionSchema, DocumentoInteraccion.config(sequelize));


    //Asociaciones
    TipoPersona.associate({Persona});
    Interaccion.associate({Persona, PersonaInteraccion});
    DocumentoInteraccion.associate({ Interaccion });

}

module.exports = setupHistoriaClinicaModels;
