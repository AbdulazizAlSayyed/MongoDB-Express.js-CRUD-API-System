const mongoose = require('mongoose');

const stadiumSchema = new mongoose.Schema({
  stadium_name: { type: String, required: [true, 'Stadium name is required'] },
  city:         { type: String, required: [true, 'City is required'] },
  capacity:     { type: Number, min: [0, 'Capacity must be positive'] },
});

module.exports = mongoose.model('Stadium', stadiumSchema);