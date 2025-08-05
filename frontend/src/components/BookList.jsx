import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';

function BookList() {
  const { state, dispatch } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [total, setTotal] = useState(0);
  const limit = 8;

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const q = `?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`;
        const res = await fetch(`/api/books${q}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to fetch books');
        dispatch({ type: 'SET_BOOKS', payload: data.books });
        setTotal(data.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
    // eslint-disable-next-line
  }, [page, search]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <div className="flex items-center mb-4">
        <input
          type="text"
          className="border px-3 py-2 rounded w-full max-w-xs"
          placeholder="Search books..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {loading ? (
        <p className="text-center text-gray-500">Loading books...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {state.books.map(book => (
              <div key={book._id} className="bg-white p-4 rounded shadow flex flex-col">
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">{book.title}</h3>
                  <p className="text-gray-600 mb-2">by {book.author}</p>
                  {book.description && <p className="text-gray-500 text-sm mb-2">{book.description}</p>}
                  {book.genre && <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded mb-2">{book.genre}</span>}
                </div>
                <span className="text-xs text-gray-400 mt-2">Published: {book.publishedYear || 'N/A'}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded ${page === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default BookList;
