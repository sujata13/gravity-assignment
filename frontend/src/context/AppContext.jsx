import React, { createContext, useReducer, useContext, useEffect } from 'react';

const initialState = {
  user: null,
  token: null,
  books: [],
  reviews: [],
  readingList: [],
  feed: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
      return { ...state, user: action.payload.user, token: action.payload.token, error: null };
    case 'LOGOUT':
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      return { ...state, user: null, token: null, readingList: [], error: null };
    case 'SET_BOOKS':
      return { ...state, books: action.payload };
    case 'SET_REVIEWS':
      return { ...state, reviews: action.payload };
    case 'SET_READING_LIST':
      return { ...state, readingList: action.payload };
    case 'SET_FEED':
      return { ...state, feed: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (user && token) {
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user: JSON.parse(user), token } });
    }
    // eslint-disable-next-line
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
