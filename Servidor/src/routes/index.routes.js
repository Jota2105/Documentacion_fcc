const express = require('express');
const setupHistoriaClinicaRoutes = require('./historia.routes');



function routerApi(app){
    const router = express.Router();
    app.use('/api/fcc', router)
    setupHistoriaClinicaRoutes(router);
}

module.exports = routerApi;