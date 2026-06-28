const Player  = require('../models/Player');
const AppError = require('../utils/AppError');

exports.createPlayer = async (req, res, next) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json({ status: 'success', data: player });
  } catch (err) { next(err); }
};

exports.getAllPlayers = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;
    const players = await Player.find().populate('club').skip(skip).limit(limit);
    const total   = await Player.countDocuments();
    res.json({ status: 'success', total, page, limit, data: players });
  } catch (err) { next(err); }
};

exports.getPlayerById = async (req, res, next) => {
  try {
    const player = await Player.findById(req.params.id).populate('club');
    if (!player) return next(new AppError('Player not found', 404));
    res.json({ status: 'success', data: player });
  } catch (err) { next(err); }
};

exports.updatePlayer = async (req, res, next) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!player) return next(new AppError('Player not found', 404));
    res.json({ status: 'success', data: player });
  } catch (err) { next(err); }
};

exports.deletePlayer = async (req, res, next) => {
  try {
    const player = await Player.findByIdAndDelete(req.params.id);
    if (!player) return next(new AppError('Player not found', 404));
    res.json({ status: 'success', message: 'Player deleted' });
  } catch (err) { next(err); }
};