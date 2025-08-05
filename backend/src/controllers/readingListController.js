import User from '../models/User.js';
import Book from '../models/Book.js';

export const getReadingList = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('readingList');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json(user.readingList);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const addToReadingList = async (req, res) => {
  try {
    const { bookId } = req.body;
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    if (!bookId) return res.status(400).json({ message: 'Book ID required.' });
    if (user.readingList.includes(bookId)) {
      return res.status(409).json({ message: 'Book already in reading list.' });
    }
    user.readingList.push(bookId);
    await user.save();
    res.status(200).json({ message: 'Book added to reading list.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const removeFromReadingList = async (req, res) => {
  try {
    const { bookId } = req.body;
    const user = await User.findById(req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    user.readingList = user.readingList.filter(
      (id) => id.toString() !== bookId
    );
    await user.save();
    res.status(200).json({ message: 'Book removed from reading list.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
