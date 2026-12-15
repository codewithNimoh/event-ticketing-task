const { store, getNextId } = require("../task/data");

class CategoryModel {
  static getAll() {
    return store.categories;
  }

  static getById(id) {
    const category = store.categories.find((c) => Number(c.id) === Number(id));
    if (!category) {
      const error = new Error("Category not found");
      error.statusCode = 404;
      throw error;
    }
    return category;
  }

  static create({ name, description }) {
    if (!name || !description) {
      const error = new Error("name and description are required");
      error.statusCode = 400;
      throw error;
    }

    const newCategory = {
      id: getNextId(store.categories),
      name,
      description,
    };

    store.categories.push(newCategory);
    return newCategory;
  }

  static update(id, { name, description }) {
    const index = store.categories.findIndex((c) => Number(c.id) === Number(id));
    if (index === -1) {
      const error = new Error("Category not found");
      error.statusCode = 404;
      throw error;
    }

    if (!name || !description) {
      const error = new Error("name and description are required");
      error.statusCode = 400;
      throw error;
    }

    const updatedCategory = {
      id: store.categories[index].id,
      name,
      description,
    };

    store.categories[index] = updatedCategory;
    return updatedCategory;
  }

  static delete(id) {
    const index = store.categories.findIndex((c) => Number(c.id) === Number(id));
    if (index === -1) {
      const error = new Error("Category not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.categories.splice(index, 1);
    return deleted;
  }
}

module.exports = CategoryModel;