import express from 'express';
import * as bookController from '../controllers/bookController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBook);
router.post('/', auth, bookController.createBook);
router.put('/:id', auth, bookController.updateBook);
router.delete('/:id', auth, bookController.deleteBook);

export default router;
