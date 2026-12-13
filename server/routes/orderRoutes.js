const express = require('express');
const {
  getMyOrders,
  getOrderById,
} = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);
router.get('/', getMyOrders);
router.get('/:id', getOrderById);

module.exports = router;
