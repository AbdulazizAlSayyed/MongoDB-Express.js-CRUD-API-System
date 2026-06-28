const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
  club_name:    { type: String, required: [true, 'Club name is required'] },
  founded_year: { type: Number },
  city:         { type: String },
  stadium:      { type: mongoose.Schema.Types.ObjectId, ref: 'Stadium', required: true },
});

module.exports = mongoose.model('Club', clubSchema);