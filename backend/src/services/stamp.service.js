// src/services/stamp.service.js
let stampLedger = [];

exports.earnStamp = async (order) => {
  if (order.stamp_issued) return;

  const stamp = Math.floor(order.total_amount / 5);

  if (stamp <= 0) return;

  stampLedger.push({
    user_id: order.user_id,
    order_id: order.id,
    change_amount: stamp
  });

  order.stamp_issued = true;

  console.log(`✅ Stamp earned: +${stamp}`);
};