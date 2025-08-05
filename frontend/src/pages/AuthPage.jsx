import React from 'react';
import AuthForm from '../components/AuthForm';

function AuthPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Sign Up / Login</h2>
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <AuthForm />
      </div>
    </div>
  );
}

export default AuthPage;
