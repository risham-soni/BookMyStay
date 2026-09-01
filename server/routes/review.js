const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview, authenticateToken, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// POST /api/listings/:id/reviews
router.post("/", authenticateToken, validateReview, wrapAsync(reviewController.createReview));

// DELETE /api/listings/:id/reviews/:reviewId
router.delete("/:reviewId", authenticateToken, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
