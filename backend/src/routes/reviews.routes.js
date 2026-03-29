const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviews.controller');
const {requireAuth} = require('../middleware/auth.middleware');


// router.get('/reviews', reviewsController.getAllReviews);
router.get('/book/:bookId',reviewsController.getReviewsByBook);

router.post('/', requireAuth, reviewsController.createReview);

router.put("/:id", requireAuth, reviewsController.updateReview);

router.delete("/:id", requireAuth, reviewsController.deleteReview);


module.exports = router;