const Stadium = require('../models/Stadium');
const AppError = require('../utils/AppError');

exports.createStadium = async (req, res, next) => {
  try {
    const stadium = await Stadium.create(req.body);
    res.status(201).json({ status: 'success', data: stadium });
  } catch (err) { next(err); }
};

exports.getAllStadiums = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;
    const stadiums = await Stadium.find().skip(skip).limit(limit);
    const total    = await Stadium.countDocuments();
    res.json({ status: 'success', total, page, limit, data: stadiums });
  } catch (err) { next(err); }
};

exports.getStadiumById = async (req, res, next) => {
  try {
    const stadium = await Stadium.findById(req.params.id);
    if (!stadium) return next(new AppError('Stadium not found', 404));
    res.json({ status: 'success', data: stadium });
  } catch (err) { next(err); }
};

exports.updateStadium = async (req, res, next) => {
  try {
    const stadium = await Stadium.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!stadium) return next(new AppError('Stadium not found', 404));
    res.json({ status: 'success', data: stadium });
  } catch (err) { next(err); }
};

exports.deleteStadium = async (req, res, next) => {
  try {
    const stadium = await Stadium.findByIdAndDelete(req.params.id);
    if (!stadium) return next(new AppError('Stadium not found', 404));
    res.json({ status: 'success', message: 'Stadium deleted' });
  } catch (err) { next(err); }
};