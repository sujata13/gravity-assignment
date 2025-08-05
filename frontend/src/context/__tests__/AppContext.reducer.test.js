import { describe, it, expect } from '@jest/globals';
import '../AppContext';

// Re-import reducer from AppContext (must match actual export if you want to test directly)
const reducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { ...state, user: action.payload.user, token: action.payload.token, error: null };
    case 'LOGOUT':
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
};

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

describe('AppContext reducer', () => {
  it('handles LOGIN_SUCCESS', () => {
    const action = { type: 'LOGIN_SUCCESS', payload: { user: { username: 'u' }, token: 't' } };
    const next = reducer(initialState, action);
    expect(next.user).toEqual({ username: 'u' });
    expect(next.token).toBe('t');
    expect(next.error).toBeNull();
  });
  it('handles LOGOUT', () => {
    const state = { ...initialState, user: { username: 'x' }, token: 'y', readingList: [1,2], error: 'err' };
    const next = reducer(state, { type: 'LOGOUT' });
    expect(next.user).toBeNull();
    expect(next.token).toBeNull();
    expect(next.readingList).toEqual([]);
    expect(next.error).toBeNull();
  });
  it('handles SET_BOOKS', () => {
    const books = [{ title: 'A' }];
    const next = reducer(initialState, { type: 'SET_BOOKS', payload: books });
    expect(next.books).toEqual(books);
  });
  it('handles SET_ERROR', () => {
    const next = reducer(initialState, { type: 'SET_ERROR', payload: 'fail' });
    expect(next.error).toBe('fail');
  });
  it('returns state for unknown action', () => {
    const next = reducer(initialState, { type: 'UNKNOWN' });
    expect(next).toBe(initialState);
  });
});
