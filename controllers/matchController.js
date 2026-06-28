const Match    = require('../models/Match');
const AppError = require('../utils/AppError');

exports.createMatch = async (req, res, next) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json({ status: 'success', data: match });
  } catch (err) { next(err); }
};

exports.getAllMatches = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;
    const matches = await Match.find()
      .populate('home_club away_club stadium')
      .skip(skip).limit(limit);
    const total = await Match.countDocuments();
    res.json({ status: 'success', total, page, limit, data: matches });
  } catch (err) { next(err); }
};

exports.getMatchById = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.id).populate('home_club away_club stadium');
    if (!match) return next(new AppError('Match not found', 404));
    res.json({ status: 'success', data: match });
  } catch (err) { next(err); }
};

exports.updateMatch = async (req, res, next) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!match) return next(new AppError('Match not found', 404));
    res.json({ status: 'success', data: match });
  } catch (err) { next(err); }
};

exports.deleteMatch = async (req, res, next) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) return next(new AppError('Match not found', 404));
    res.json({ status: 'success', message: 'Match deleted' });
  } catch (err) { next(err); }
};