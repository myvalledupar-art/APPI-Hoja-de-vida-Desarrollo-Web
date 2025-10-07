const express = require('express');
const router = express.Router();
const Experience = require('../models/experience.model');

// POST: Crear nueva experiencia
router.post('/', async (req, res) => {
  try {
    const nuevaExperiencia = new Experience(req.body);
    const guardada = await nuevaExperiencia.save();
    res.status(201).json(guardada);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET: Listar todas las experiencias
router.get('/', async (req, res) => {
  try {
    const experiencias = await Experience.find();
    res.json(experiencias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
