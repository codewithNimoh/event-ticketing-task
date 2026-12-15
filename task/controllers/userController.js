const UserService = require("../../services/userService");

function getAllUsers(req, res, next) {
  try {
    const users = UserService.getAll();
    return res.status(200).json(users);
  } catch (err) {
    next(err);
  }
}

function getUserById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user = UserService.getById(id);
    return res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

function createUser(req, res, next) {
  try {
    const { name, email } = req.body;
    const newUser = UserService.create({ name, email });
    return res.status(201).json(newUser);
  } catch (err) {
    next(err);
  }
}

function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { name, email } = req.body;
    const updatedUser = UserService.update(id, { name, email });
    return res.status(200).json(updatedUser);
  } catch (err) {
    next(err);
  }
}

function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = UserService.delete(id);
    return res.status(200).json({ message: "User deleted", user: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};