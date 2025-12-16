const express = require('express');
const router = express.Router();
const InteraccionService = require('../../services/historia.services/interaccion.service');

const service = new InteraccionService();

router.get('/', async (req, res) => {
  try {
    const data = await service.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
