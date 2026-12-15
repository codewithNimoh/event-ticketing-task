const ProductModel = require("../../models/productModel");

function getAllProducts(req, res, next) {
  try {
    const products = ProductModel.getAll();
    return res.status(200).json(products);
  } catch (err) {
    next(err);
  }
}

function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const product = ProductModel.getById(id);
    return res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}

function createProduct(req, res, next) {
  try {
    const { name, categoryId, price, stock } = req.body;
    const newProduct = ProductModel.create({ name, categoryId, price, stock });
    return res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
}

function updateProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { name, categoryId, price, stock } = req.body;
    const updatedProduct = ProductModel.update(id, { name, categoryId, price, stock });
    return res.status(200).json(updatedProduct);
  } catch (err) {
    next(err);
  }
}

function deleteProduct(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = ProductModel.delete(id);
    return res.status(200).json({ message: "Product deleted", product: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};