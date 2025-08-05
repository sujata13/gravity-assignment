import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function NavBar() {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/auth');
  };

  return (
    <nav className="bg-white shadow mb-8 p-4 flex gap-4 justify-center items-center">
      <Link className="text-blue-600 hover:underline" to="/">Catalog</Link>
      <Link className="text-blue-600 hover:underline" to="/reading-list">Reading List</Link>
      <Link className="text-blue-600 hover:underline" to="/reviews">Reviews</Link>
      <Link className="text-blue-600 hover:underline" to="/feed">Live Feed</Link>
      {state.user ? (
        <>
          <span className="text-gray-700 font-medium">Hello, {state.user.username}</span>
          <button onClick={handleLogout} className="text-red-500 hover:underline ml-2">Logout</button>
        </>
      ) : (
        <Link className="text-blue-600 hover:underline" to="/auth">Sign Up / Login</Link>
      )}
    </nav>
  );
}

export default NavBar;
