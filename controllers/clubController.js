const Club     = require('../models/Club');
const AppError = require('../utils/AppError');

exports.createClub = async (req, res, next) => {
  try {
    const club = await Club.create(req.body);
    res.status(201).json({ status: 'success', data: club });
  } catch (err) { next(err); }
};

exports.getAllClubs = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;
    const clubs = await Club.find().populate('stadium').skip(skip).limit(limit);
    const total = await Club.countDocuments();
    res.json({ status: 'success', total, page, limit, data: clubs });
  } catch (err) { next(err); }
};

exports.getClubById = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id).populate('stadium');
    if (!club) return next(new AppError('Club not found', 404));
    res.json({ status: 'success', data: club });
  } catch (err) { next(err); }
};

exports.updateClub = async (req, res, next) => {
  try {
    const club = await Club.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!club) return next(new AppError('Club not found', 404));
    res.json({ status: 'success', data: club });
  } catch (err) { next(err); }
};

exports.deleteClub = async (req, res, next) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) return next(new AppError('Club not found', 404));
    res.json({ status: 'success', message: 'Club deleted' });
  } catch (err) { next(err); }
};