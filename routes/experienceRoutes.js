const express = require('express');
const router = express.Router();
const Experience = require('../models/experienceModel');

router.post('/', async (req, res) => {
  try {
    const newExp = new Experience(req.body);
    const saved = await newExp.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  const experiences = await Experience.find();
  res.json(experiences);
});

router.get('/:id', async (req, res) => {
  const experience = await Experience.findById(req.params.id);
  res.json(experience);
});

router.put('/:id', async (req, res) => {
  const updated = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Experience.findByIdAndDelete(req.params.id);
  res.json({ message: 'Eliminado correctamente' });
});

module.exports = router;


