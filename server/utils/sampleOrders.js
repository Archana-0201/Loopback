const Order = require('../models/Order');
const Product = require('../models/Product');

function dateDaysAgo(days) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date;
}

async function createSampleOrdersForUser(userId) {
  const products = await Product.find().limit(6);
  if (products.length === 0) {
    throw new Error('Products must be seeded before customer registration');
  }

  const first = products[0];
  const second = products[1] || first;
  const third = products[2] || first;
  const suffix = String(userId).slice(-8).toUpperCase();

  const orders = [
    {
      orderNumber: `LB-${suffix}-1001`,
      user: userId,
      orderDate: dateDaysAgo(2),
      items: [{
        product: first._id,
        name: first.name,
        variant: 'Size M / Black',
        price: first.price,
        quantity: 1,
        returnWindowDays: first.returnWindowDays,
      }],
    },
    {
      orderNumber: `LB-${suffix}-1002`,
      user: userId,
      orderDate: dateDaysAgo(Math.max(0, second.returnWindowDays - 1)),
      items: [{
        product: second._id,
        name: second.name,
        variant: 'Size L / Navy',
        price: second.price,
        quantity: 2,
        returnWindowDays: second.returnWindowDays,
      }],
    },
    {
      orderNumber: `LB-${suffix}-1003`,
      user: userId,
      orderDate: dateDaysAgo(third.returnWindowDays + 7),
      items: [{
        product: third._id,
        name: third.name,
        variant: 'One Size / Gray',
        price: third.price,
        quantity: 1,
        returnWindowDays: third.returnWindowDays,
      }],
    },
  ];

  const withTotals = orders.map((order) => ({
    ...order,
    totalAmount: order.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ),
  }));

  return Order.insertMany(withTotals);
}

module.exports = { createSampleOrdersForUser };
