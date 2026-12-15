const { store, getNextId } = require("../task/data");

class ReviewModel {
  static getAll() {
    return store.reviews;
  }

  static getById(id) {
    const review = store.reviews.find((r) => Number(r.id) === Number(id));
    if (!review) {
      const error = new Error("Review not found");
      error.statusCode = 404;
      throw error;
    }
    return review;
  }

  static create({ userId, eventId, rating, comment }) {
    if (userId === undefined || eventId === undefined || rating === undefined || !comment) {
      const error = new Error("userId, eventId, rating, and comment are required");
      error.statusCode = 400;
      throw error;
    }

    const ratingNum = Number(rating);
    if (ratingNum < 1 || ratingNum > 5 || Number.isNaN(ratingNum)) {
      const error = new Error("rating must be a number between 1 and 5");
      error.statusCode = 400;
      throw error;
    }

    const userExists = store.users.some((u) => Number(u.id) === Number(userId));
    if (!userExists) {
      const error = new Error("Referenced userId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const eventExists = store.events.some((e) => Number(e.id) === Number(eventId));
    if (!eventExists) {
      const error = new Error("Referenced eventId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const newReview = {
      id: getNextId(store.reviews),
      userId: Number(userId),
      eventId: Number(eventId),
      rating: ratingNum,
      comment,
    };

    store.reviews.push(newReview);
    return newReview;
  }

  static update(id, { userId, eventId, rating, comment }) {
    const index = store.reviews.findIndex((r) => Number(r.id) === Number(id));
    if (index === -1) {
      const error = new Error("Review not found");
      error.statusCode = 404;
      throw error;
    }

    if (userId === undefined || eventId === undefined || rating === undefined || !comment) {
      const error = new Error("userId, eventId, rating, and comment are required");
      error.statusCode = 400;
      throw error;
    }

    const ratingNum = Number(rating);
    if (ratingNum < 1 || ratingNum > 5 || Number.isNaN(ratingNum)) {
      const error = new Error("rating must be a number between 1 and 5");
      error.statusCode = 400;
      throw error;
    }

    const userExists = store.users.some((u) => Number(u.id) === Number(userId));
    if (!userExists) {
      const error = new Error("Referenced userId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const eventExists = store.events.some((e) => Number(e.id) === Number(eventId));
    if (!eventExists) {
      const error = new Error("Referenced eventId does not exist");
      error.statusCode = 400;
      throw error;
    }

    const updatedReview = {
      id: store.reviews[index].id,
      userId: Number(userId),
      eventId: Number(eventId),
      rating: ratingNum,
      comment,
    };

    store.reviews[index] = updatedReview;
    return updatedReview;
  }

  static delete(id) {
    const index = store.reviews.findIndex((r) => Number(r.id) === Number(id));
    if (index === -1) {
      const error = new Error("Review not found");
      error.statusCode = 404;
      throw error;
    }
    const [deleted] = store.reviews.splice(index, 1);
    return deleted;
  }
}

module.exports = ReviewModel;