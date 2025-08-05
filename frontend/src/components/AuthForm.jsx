import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const initialState = {
  username: '',
  email: '',
  password: '',
  isLogin: true,
};

function AuthForm() {
  const { dispatch } = useAppContext();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleMode = () => {
    setForm((f) => ({ ...f, isLogin: !f.isLogin }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const endpoint = form.isLogin ? '/api/auth/login' : '/api/auth/signup';
      const payload = form.isLogin
        ? { email: form.email, password: form.password }
        : { username: form.username, email: form.email, password: form.password };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      if (form.isLogin) {
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user: data.user, token: data.token } });
      } else {
        setForm({ ...initialState, isLogin: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4 w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto px-2 sm:px-4" onSubmit={handleSubmit}>
      {!form.isLogin && (
        <div>
          <label className="block mb-1 font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
      )}
      <div>
        <label className="block mb-1 font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />
      </div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded font-semibold disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Please wait...' : form.isLogin ? 'Login' : 'Sign Up'}
      </button>
      <button
        type="button"
        onClick={toggleMode}
        className="w-full text-blue-600 hover:underline text-sm mt-2"
      >
        {form.isLogin ? 'No account? Sign up' : 'Already have an account? Login'}
      </button>
    </form>
  );
}

export default AuthForm;
