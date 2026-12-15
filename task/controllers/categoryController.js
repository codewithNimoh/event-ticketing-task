const CategoryModel = require("../../models/categoryModel");

function getAllCategories(req, res, next) {
  try {
    const categories = CategoryModel.getAll();
    return res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
}

function getCategoryById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const category = CategoryModel.getById(id);
    return res.status(200).json(category);
  } catch (err) {
    next(err);
  }
}

function createCategory(req, res, next) {
  try {
    const { name, description } = req.body;
    const newCategory = CategoryModel.create({ name, description });
    return res.status(201).json(newCategory);
  } catch (err) {
    next(err);
  }
}

function updateCategory(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { name, description } = req.body;
    const updatedCategory = CategoryModel.update(id, { name, description });
    return res.status(200).json(updatedCategory);
  } catch (err) {
    next(err);
  }
}

function deleteCategory(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = CategoryModel.delete(id);
    return res.status(200).json({ message: "Category deleted", category: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};