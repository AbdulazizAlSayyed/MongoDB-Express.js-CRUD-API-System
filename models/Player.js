const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  first_name:   { type: String, required: [true, 'First name is required'] },
  last_name:    { type: String, required: [true, 'Last name is required'] },
  birth_date:   { type: Date },
  nationality:  { type: String },
  position:     { type: String, enum: ['Goalkeeper','Defender','Midfielder','Forward'] },
  shirt_number: { type: Number },
  club:         { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
});

module.exports = mongoose.model('Player', playerSchema);