const express = require('express')
const router = express.Router()
const tipo_personaController = require("../../controllers/historia.controllers/tipo_persona.controller")

router.get('/', tipo_personaController.get)

router.get('/:id', tipo_personaController.getById)

router.post('/', tipo_personaController.create)

router.put('/:id', tipo_personaController.update)

router.delete('/:id', tipo_personaController._delete)

module.exports=router;