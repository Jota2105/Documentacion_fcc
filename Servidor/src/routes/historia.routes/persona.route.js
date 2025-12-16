const express = require("express")
const router = express.Router()
const PersonaController = require("../../controllers/historia.controllers/persona.controller")

router.get('/', PersonaController.get)

router.get('/:id', PersonaController.getById)

router.post('/', PersonaController.create)

router.put('/:id', PersonaController.update)

router.delete('/:id', PersonaController._delete)

module.exports=router