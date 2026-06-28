const mongoose = require('mongoose');

const transferSchema = new mongoose.Schema({
  player:        { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  from_club:     { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  to_club:       { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  transfer_date: { type: Date },
  fee:           { type: Number, min: 0 },
});

module.exports = mongoose.model('Transfer', transferSchema);