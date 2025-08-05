import Review from '../models/Review.js';
import Book from '../models/Book.js';

export const getReviews = async (req, res) => {
  try {
    const { bookId } = req.query;
    const query = bookId ? { book: bookId } : {};
    const reviews = await Review.find(query).populate('user', 'username').populate('book', 'title');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const createReview = async (req, res) => {
  try {
    const { book, rating, comment } = req.body;
    if (!book || !rating) {
      return res.status(400).json({ message: 'Book and rating are required.' });
    }
    const review = new Review({
      user: req.user.userId,
      book,
      rating,
      comment,
    });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
