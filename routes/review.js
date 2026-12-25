const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsyc.js");
const {validateReview,isLoggedIn,isAuthor} = require("../Middleware.js");

const reviewController = require("../controllers/reviews.js");
// Post Route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

// Review delete Route
router.delete("/:reviewId",isLoggedIn,wrapAsync(isAuthor),wrapAsync(reviewController.destroyReview));

module.exports = router;