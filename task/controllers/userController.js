const { store, getNextId } = require("../data");

function getAllUsers(req, res) {
  return res.status(200).json(store.users);
}

function getUserById(req, res) {
  const id = Number(req.params.id);
  const user = store.users.find((u) => Number(u.id) === id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.status(200).json(user);
}

function createUser(req, res) {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const newUser = {
    id: getNextId(store.users),
    name,
    email,
  };

  store.users.push(newUser);
  return res.status(201).json(newUser);
}

function updateUser(req, res) {
  const id = Number(req.params.id);
  const index = store.users.findIndex((u) => Number(u.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const updatedUser = {
    id: store.users[index].id,
    name,
    email,
  };

  store.users[index] = updatedUser;
  return res.status(200).json(updatedUser);
}

function deleteUser(req, res) {
  const id = Number(req.params.id);
  const index = store.users.findIndex((u) => Number(u.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  const [deleted] = store.users.splice(index, 1);
  return res.status(200).json({ message: "User deleted", user: deleted });
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};