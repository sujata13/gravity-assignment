import Book from '../models/Book.js';

export const getBooks = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const query = search ? { title: { $regex: search, $options: 'i' } } : {};
    const books = await Book.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Book.countDocuments(query);
    res.json({ books, total });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, description, coverUrl, genre, publishedYear } = req.body;
    const book = new Book({ title, author, description, coverUrl, genre, publishedYear });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    res.json({ message: 'Book deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
