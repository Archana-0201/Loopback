const Order = require('../models/Order');
const ReturnRequest = require('../models/ReturnRequest');
const { getReturnEligibility } = require('../utils/eligibility');

const RESOLUTIONS = ['Refund', 'Exchange', 'Replacement'];
const REASONS = ['Damaged', 'Defective', 'Wrong item', 'Size or fit', 'Not as described', 'Other'];

async function createReturn(req, res, next) {
  try {
    const {
      orderId,
      orderItemId,
      resolution,
      reason,
      description,
      exchangeFor = '',
    } = req.body;

    if (!orderId || !orderItemId || !resolution || !reason || !description) {
      const error = new Error('Order, item, resolution, reason, and description are required');
      error.statusCode = 400;
      return next(error);
    }
    if (!RESOLUTIONS.includes(resolution)) {
      const error = new Error('Invalid resolution');
      error.statusCode = 400;
      return next(error);
    }
    if (!REASONS.includes(reason)) {
      const error = new Error('Invalid reason');
      error.statusCode = 400;
      return next(error);
    }

    const trimmedDescription = description.trim();
    if (trimmedDescription.length < 10 || trimmedDescription.length > 500) {
      const error = new Error('Description must be between 10 and 500 characters');
      error.statusCode = 400;
      return next(error);
    }
    if (resolution === 'Exchange' && !exchangeFor.trim()) {
      const error = new Error('exchangeFor is required for Exchange');
      error.statusCode = 400;
      return next(error);
    }

    const order = await Order.findById(orderId);
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }
    if (order.user.toString() !== req.user._id.toString()) {
      const error = new Error('Access denied');
      error.statusCode = 403;
      return next(error);
    }

    const item = order.items.id(orderItemId);
    if (!item) {
      const error = new Error('Order item not found');
      error.statusCode = 404;
      return next(error);
    }

    const eligibility = getReturnEligibility(order.orderDate, item.returnWindowDays);
    if (!eligibility.eligible) {
      const error = new Error(eligibility.reason);
      error.statusCode = 400;
      return next(error);
    }

    const activeRequest = await ReturnRequest.exists({
      order: order._id,
      orderItemId: item._id,
      blocksNewRequest: true,
    });
    if (activeRequest) {
      const error = new Error('An active return request already exists for this item');
      error.statusCode = 409;
      return next(error);
    }

    const returnRequest = await ReturnRequest.create({
      user: req.user._id,
      order: order._id,
      orderItemId: item._id,
      product: item.product,
      resolution,
      reason,
      description: trimmedDescription,
      exchangeFor: resolution === 'Exchange' ? exchangeFor.trim() : '',
      status: 'Requested',
      blocksNewRequest: true,
      statusHistory: [{
        status: 'Requested',
        note: 'Return request submitted by customer',
        changedBy: req.user._id,
        changedAt: new Date(),
      }],
    });

    res.status(201).json(returnRequest);
  } catch (error) {
    next(error);
  }
}

async function getMyReturns(req, res, next) {
  try {
    const returns = await ReturnRequest.find({ user: req.user._id })
      .populate('product', 'name imageUrl price')
      .populate('order', 'orderNumber orderDate')
      .sort({ createdAt: -1 });
    res.json(returns);
  } catch (error) {
    next(error);
  }
}

async function getReturnById(req, res, next) {
  try {
    const returnRequest = await ReturnRequest.findById(req.params.id)
      .populate('product', 'name imageUrl price')
      .populate('order', 'orderNumber orderDate')
      .populate('user', 'name email')
      .populate('statusHistory.changedBy', 'name role');

    if (!returnRequest) {
      const error = new Error('Return request not found');
      error.statusCode = 404;
      return next(error);
    }
    const owner = returnRequest.user._id.toString() === req.user._id.toString();
    if (!owner && req.user.role !== 'admin') {
      const error = new Error('Access denied');
      error.statusCode = 403;
      return next(error);
    }
    res.json(returnRequest);
  } catch (error) {
    next(error);
  }
}

module.exports = { createReturn, getMyReturns, getReturnById };
