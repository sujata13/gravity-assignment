import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import BookList from '../BookList';
import { AppProvider } from '../../context/AppContext';

const mockBooks = [
  { _id: '1', title: 'Book One', author: 'Author A', description: 'Desc', genre: 'Fiction', publishedYear: 2020 },
  { _id: '2', title: 'Book Two', author: 'Author B', description: 'Desc2', genre: 'Nonfiction', publishedYear: 2021 },
];

global.fetch = jest.fn((url) => {
  if (url.startsWith('/api/books')) {
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve({ books: mockBooks, total: 2 }),
    });
  }
  return Promise.reject(new Error('Unknown fetch'));
});

function renderWithProvider(ui) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe('BookList', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders books from API', async () => {
    renderWithProvider(<BookList />);
    expect(screen.getByText(/loading books/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/book one/i)).toBeInTheDocument();
      expect(screen.getByText(/book two/i)).toBeInTheDocument();
    });
  });

  it('searches for books', async () => {
    renderWithProvider(<BookList />);
    await waitFor(() => screen.getByText(/book one/i));
    fireEvent.change(screen.getByPlaceholderText(/search books/i), { target: { value: 'Book' } });
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('search=Book'));
  });

  it('shows error on fetch failure', async () => {
    global.fetch.mockImplementationOnce(() => Promise.resolve({ ok: false, json: () => Promise.resolve({ message: 'fail' }) }));
    renderWithProvider(<BookList />);
    await waitFor(() => {
      expect(screen.getByText(/fail/i)).toBeInTheDocument();
    });
  });
});
