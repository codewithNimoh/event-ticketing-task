const { store, getNextId } = require("../task/data");

class ProductModel {
  static getAll() {
    return store.products;
  }

  static getById(id) {
    const product = store.products.find((p) => Number(p.id) === Number(id));
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }
    return product;
  }

  static create({ name, categoryId, price, stock }) {
    if (!name || categoryId === undefined || price === undefined || stock === undefined) {
      const error = new Error("name, categoryId, price, and stock are required");
      error.statusCode = 400;
      throw error;
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);
    if (priceNum < 0 || Number.isNaN(priceNum)) {
      const error = new Error("price must be a valid non-negative number");
      error.statusCode = 400;
      throw error;
    }
    if (stockNum < 0 || Number.isNaN(stockNum)) {
      const error = new Error("stock must be a valid non-negative number");
      error.statusCode = 400;
      throw error;
    }

    const categoryExists = store.categories.some((c) => Number(c.id) === Number(categoryId));
    if (!categoryExists) {
      const error = new Error("Referenced categoryId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const newProduct = {
      id: getNextId(store.products),
      name,
      categoryId: Number(categoryId),
      price: priceNum,
      stock: stockNum,
    };

    store.products.push(newProduct);
    return newProduct;
  }

  static update(id, { name, categoryId, price, stock }) {
    const index = store.products.findIndex((p) => Number(p.id) === Number(id));
    if (index === -1) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    if (!name || categoryId === undefined || price === undefined || stock === undefined) {
      const error = new Error("name, categoryId, price, and stock are required");
      error.statusCode = 400;
      throw error;
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);
    if (priceNum < 0 || Number.isNaN(priceNum)) {
      const error = new Error("price must be a valid non-negative number");
      error.statusCode = 400;
      throw error;
    }
    if (stockNum < 0 || Number.isNaN(stockNum)) {
      const error = new Error("stock must be a valid non-negative number");
      error.statusCode = 400;
      throw error;
    }

    const categoryExists = store.categories.some((c) => Number(c.id) === Number(categoryId));
    if (!categoryExists) {
      const error = new Error("Referenced categoryId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const updatedProduct = {
      id: store.products[index].id,
      name,
      categoryId: Number(categoryId),
      price: priceNum,
      stock: stockNum,
    };

    store.products[index] = updatedProduct;
    return updatedProduct;
  }

  static delete(id) {
    const index = store.products.findIndex((p) => Number(p.id) === Number(id));
    if (index === -1) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.products.splice(index, 1);
    return deleted;
  }
}

module.exports = ProductModel;