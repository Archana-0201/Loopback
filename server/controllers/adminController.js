const ReturnRequest = require('../models/ReturnRequest');
const { isValidTransition } = require('../utils/statusTransitions');

async function getAllReturns(req, res, next) {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const returns = await ReturnRequest.find(filter)
      .populate('user', 'name email')
      .populate('product', 'name price')
      .populate('order', 'orderNumber orderDate')
      .sort({ createdAt: -1 });
    res.json(returns);
  } catch (error) {
    next(error);
  }
}

async function updateReturnStatus(req, res, next) {
  try {
    const { status, note = '', rejectionReason = '' } = req.body;
    if (!status) {
      const error = new Error('Target status is required');
      error.statusCode = 400;
      return next(error);
    }
    if (status === 'Rejected' && !rejectionReason.trim()) {
      const error = new Error('Rejection reason is required');
      error.statusCode = 400;
      return next(error);
    }

    const current = await ReturnRequest.findById(req.params.id);
    if (!current) {
      const error = new Error('Return request not found');
      error.statusCode = 404;
      return next(error);
    }
    if (!isValidTransition(current.status, status)) {
      const error = new Error(`Invalid status transition from ${current.status} to ${status}`);
      error.statusCode = 400;
      return next(error);
    }

    const update = {
      $set: { status },
      $push: {
        statusHistory: {
          status,
          note: note.trim() || (status === 'Rejected'
            ? rejectionReason.trim()
            : `Status updated to ${status}`),
          changedBy: req.user._id,
          changedAt: new Date(),
        },
      },
    };
    if (status === 'Rejected') {
      update.$set.rejectionReason = rejectionReason.trim();
      update.$set.blocksNewRequest = false;
    }

    const updated = await ReturnRequest.findOneAndUpdate(
      { _id: current._id, status: current.status },
      update,
      { new: true }
    )
      .populate('user', 'name email')
      .populate('product', 'name price')
      .populate('order', 'orderNumber orderDate')
      .populate('statusHistory.changedBy', 'name role');

    if (!updated) {
      const error = new Error('Status was already updated by another request');
      error.statusCode = 409;
      return next(error);
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function getStats(req, res, next) {
  try {
    const rows = await ReturnRequest.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const counts = {
      Requested: 0,
      Approved: 0,
      'Picked Up': 0,
      Completed: 0,
      Rejected: 0,
    };
    rows.forEach((row) => {
      if (row._id in counts) counts[row._id] = row.count;
    });
    res.json({
      total: Object.values(counts).reduce((sum, count) => sum + count, 0),
      pending: counts.Requested,
      inProgress: counts.Approved + counts['Picked Up'],
      completed: counts.Completed,
      rejected: counts.Rejected,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllReturns, updateReturnStatus, getStats };
