const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['Requested', 'Approved', 'Picked Up', 'Completed', 'Rejected'],
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  changedAt: {
    type: Date,
    default: Date.now,
  },
}, { _id: false });

const returnRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  orderItemId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  resolution: {
    type: String,
    enum: ['Refund', 'Exchange', 'Replacement'],
    required: true,
  },
  reason: {
    type: String,
    enum: ['Damaged', 'Defective', 'Wrong item', 'Size or fit', 'Not as described', 'Other'],
    required: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 500,
  },
  exchangeFor: {
    type: String,
    trim: true,
    default: '',
  },
  status: {
    type: String,
    enum: ['Requested', 'Approved', 'Picked Up', 'Completed', 'Rejected'],
    default: 'Requested',
  },
  rejectionReason: {
    type: String,
    trim: true,
    default: '',
  },
  blocksNewRequest: {
    type: Boolean,
    default: true,
  },
  statusHistory: {
    type: [statusHistorySchema],
    default: [],
  },
}, { timestamps: true });

returnRequestSchema.index(
  { order: 1, orderItemId: 1 },
  {
    unique: true,
    partialFilterExpression: { blocksNewRequest: true },
  }
);

module.exports = mongoose.model('ReturnRequest', returnRequestSchema);
