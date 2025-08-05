import express from 'express';
import * as reviewController from '../controllers/reviewController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', reviewController.getReviews);
router.post('/', auth, reviewController.createReview);

export default router;
