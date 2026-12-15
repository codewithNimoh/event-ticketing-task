const { store, getNextId } = require("../task/data");

class UserService {
  static getAll() {
    return store.users;
  }

  static getById(id) {
    const user = store.users.find((u) => Number(u.id) === Number(id));
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    return user;
  }

  static create({ name, email }) {
    if (!name || !email) {
      const error = new Error("name and email are required");
      error.statusCode = 400;
      throw error;
    }
    const newUser = {
      id: getNextId(store.users),
      name,
      email,
    };
    store.users.push(newUser);
    return newUser;
  }

  static update(id, { name, email }) {
    const index = store.users.findIndex((u) => Number(u.id) === Number(id));
    if (index === -1) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    if (!name || !email) {
      const error = new Error("name and email are required");
      error.statusCode = 400;
      throw error;
    }
    const updatedUser = {
      id: store.users[index].id,
      name,
      email,
    };
    store.users[index] = updatedUser;
    return updatedUser;
  }

  static delete(id) {
    const index = store.users.findIndex((u) => Number(u.id) === Number(id));
    if (index === -1) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.users.splice(index, 1);
    return deleted;
  }
}

module.exports = UserService;