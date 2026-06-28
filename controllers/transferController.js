const Transfer = require('../models/Transfer');
const AppError = require('../utils/AppError');

exports.createTransfer = async (req, res, next) => {
  try {
    const transfer = await Transfer.create(req.body);
    res.status(201).json({ status: 'success', data: transfer });
  } catch (err) { next(err); }
};

exports.getAllTransfers = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip  = (page - 1) * limit;
    const transfers = await Transfer.find()
      .populate('player from_club to_club')
      .skip(skip).limit(limit);
    const total = await Transfer.countDocuments();
    res.json({ status: 'success', total, page, limit, data: transfers });
  } catch (err) { next(err); }
};

exports.getTransferById = async (req, res, next) => {
  try {
    const transfer = await Transfer.findById(req.params.id).populate('player from_club to_club');
    if (!transfer) return next(new AppError('Transfer not found', 404));
    res.json({ status: 'success', data: transfer });
  } catch (err) { next(err); }
};

exports.updateTransfer = async (req, res, next) => {
  try {
    const transfer = await Transfer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!transfer) return next(new AppError('Transfer not found', 404));
    res.json({ status: 'success', data: transfer });
  } catch (err) { next(err); }
};

exports.deleteTransfer = async (req, res, next) => {
  try {
    const transfer = await Transfer.findByIdAndDelete(req.params.id);
    if (!transfer) return next(new AppError('Transfer not found', 404));
    res.json({ status: 'success', message: 'Transfer deleted' });
  } catch (err) { next(err); }
};