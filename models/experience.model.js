const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  empresa: { type: String, required: true },
  cargo: { type: String, required: true },
  fechaInicio: { type: Date, required: true },
  fechaFin: { type: Date },
  descripcion: { type: String },
  tecnologias: [{ type: String }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Experience', experienceSchema);

