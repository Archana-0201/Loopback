const express = require('express');
const {
  createReturn,
  getMyReturns,
  getReturnById,
} = require('../controllers/returnController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);
router.post('/', createReturn);
router.get('/', getMyReturns);
router.get('/:id', getReturnById);

module.exports = router;
