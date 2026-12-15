const ReviewModel = require("../../models/reviewModel");

function getAllReviews(req, res, next) {
  try {
    const reviews = ReviewModel.getAll();
    return res.status(200).json(reviews);
  } catch (err) {
    next(err);
  }
}

function getReviewById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const review = ReviewModel.getById(id);
    return res.status(200).json(review);
  } catch (err) {
    next(err);
  }
}

function createReview(req, res, next) {
  try {
    const { userId, eventId, rating, comment } = req.body;
    const newReview = ReviewModel.create({ userId, eventId, rating, comment });
    return res.status(201).json(newReview);
  } catch (err) {
    next(err);
  }
}

function updateReview(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { userId, eventId, rating, comment } = req.body;
    const updatedReview = ReviewModel.update(id, { userId, eventId, rating, comment });
    return res.status(200).json(updatedReview);
  } catch (err) {
    next(err);
  }
}

function deleteReview(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = ReviewModel.delete(id);
    return res.status(200).json({ message: "Review deleted", review: deleted });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
};