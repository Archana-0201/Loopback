const Order = require('../models/Order');
const { getReturnEligibility } = require('../utils/eligibility');
const { isOwner } = require('../utils/authorization');

function addEligibility(orderDocument) {
  const order = orderDocument.toObject();
  order.items = order.items.map((item) => ({
    ...item,
    eligibility: getReturnEligibility(order.orderDate, item.returnWindowDays),
  }));
  return order;
}

async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ orderDate: -1 });
    res.json(orders.map(addEligibility));
  } catch (error) {
    next(error);
  }
}

async function getOrderById(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      const error = new Error('Order not found');
      error.statusCode = 404;
      return next(error);
    }
    if (!isOwner(order.user, req.user._id)) {
      const error = new Error('Access denied');
      error.statusCode = 403;
      return next(error);
    }
    res.json(addEligibility(order));
  } catch (error) {
    next(error);
  }
}

module.exports = { getMyOrders, getOrderById };
