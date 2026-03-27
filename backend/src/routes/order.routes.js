const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');

router.post('/', orderController.createOrder);
router.patch('/:id/status', orderController.updateStatus);

module.exports = router;