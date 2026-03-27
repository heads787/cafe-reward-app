// src/services/order.service.js
const stampService = require('./stamp.service');

let orders = [];

exports.createOrder = async ({ user_id, total_amount }) => {
  const order = {
    id: orders.length + 1,
    user_id,
    total_amount,
    status: 'pending',
    stamp_issued: false
  };

  orders.push(order);
  return order;
};

exports.updateOrderStatus = async (orderId, event) => {
  const order = orders.find(o => o.id == orderId);
  if (!order) throw new Error('Order not found');

  switch (order.status) {
    case 'pending':
      if (event === 'payment_success') order.status = 'preparing';
      break;

    case 'preparing':
      if (event === 'ready') order.status = 'ready';
      break;

    case 'ready':
      if (event === 'pickup') {
        order.status = 'picked_up';
        await stampService.earnStamp(order);
      }
      break;

    case 'picked_up':
      order.status = 'complete';
      break;

    default:
      throw new Error('Invalid transition');
  }

  return order;
};