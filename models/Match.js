const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  match_date:  { type: Date, required: [true, 'Match date is required'] },
  home_club:   { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  away_club:   { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  stadium:     { type: mongoose.Schema.Types.ObjectId, ref: 'Stadium', required: true },
  home_goals:  { type: Number, default: 0, min: 0 },
  away_goals:  { type: Number, default: 0, min: 0 },
});

module.exports = mongoose.model('Match', matchSchema);