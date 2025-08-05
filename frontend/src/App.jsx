import React from 'react';
import { AppProvider } from './context/AppContext';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import AuthPage from './pages/AuthPage';
import BookCatalogPage from './pages/BookCatalogPage';
import ReadingListPage from './pages/ReadingListPage';
import ReviewPage from './pages/ReviewPage';
import FeedPage from './pages/FeedPage';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <div className="container mx-auto px-4">
          <Routes>
            <Route path="/" element={<BookCatalogPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/reviews" element={<ReviewPage />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
