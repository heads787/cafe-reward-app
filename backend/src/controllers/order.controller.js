// src/controllers/order.controller.js
const orderService = require('../services/order.service');

exports.createOrder = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(req.body);
    res.json(order);
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const order = await orderService.updateOrderStatus(
      req.params.id,
      req.body.event
    );
    res.json(order);
  } catch (err) {
    next(err);
  }
};