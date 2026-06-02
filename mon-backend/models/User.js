const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  pseudo: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,   // convertit en minuscules
    match: [/^[a-z0-9]+$/, 'Pseudo: seulement lettres minuscules et chiffres']
  },
  bestScore: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);