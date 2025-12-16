
const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/interacciones' });

const controller = require('../../controllers/historia.controllers/documento_interaccion.controller');

router.get('/interaccion/:interaccionId/documentos', controller.getByInteraccion);
router.post(
  '/interaccion/:interaccionId/documentos',
  upload.single('file'),
  controller.createForInteraccion
);

module.exports = router;
