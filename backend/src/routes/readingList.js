import express from 'express';
import * as readingListController from '../controllers/readingListController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, readingListController.getReadingList);
router.post('/add', auth, readingListController.addToReadingList);
router.post('/remove', auth, readingListController.removeFromReadingList);

export default router;
