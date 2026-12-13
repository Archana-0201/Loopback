const Product = require('../models/Product');

async function getProducts(req, res, next) {
  try {
    res.json(await Product.find().sort({ createdAt: 1 }));
  } catch (error) {
    next(error);
  }
}

async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      return next(error);
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
}

module.exports = { getProducts, getProductById };
