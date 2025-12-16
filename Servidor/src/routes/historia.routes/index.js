const PersonaRouter = require("./persona.route")
const tipo_personaRouter =require('./tipo_persona.routes')
const DocumentoRouter = require('./documento_interaccion.routes');
const interaccionRouter = require('./interaccion.routes');

function setupHistoriaClinicaRoutes(router){
    router.use('/persona', PersonaRouter)
    router.use('/tipopersona', tipo_personaRouter)
    router.use('/documentos', DocumentoRouter);
    router.use('/interaccion', interaccionRouter);
    router.use('/', DocumentoRouter);

}
module.exports = setupHistoriaClinicaRoutes;