const express = require('express');
const {
  getAllReturns,
  updateReturnStatus,
  getStats,
} = require('../controllers/adminController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.use(auth, admin);
router.get('/returns', getAllReturns);
router.patch('/returns/:id/status', updateReturnStatus);
router.get('/stats', getStats);

module.exports = router;
