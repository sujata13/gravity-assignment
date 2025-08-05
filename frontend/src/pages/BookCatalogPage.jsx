import React from 'react';
import BookList from '../components/BookList';

function BookCatalogPage() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-6">Book Catalog</h2>
      <BookList />
    </div>
  );
}

export default BookCatalogPage;
