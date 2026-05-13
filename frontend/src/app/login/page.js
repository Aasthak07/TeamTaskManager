"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 border border-gray-200 rounded-lg shadow-sm">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-indigo-600">TaskFlow</h2>
        <h3 className="text-xl font-medium mb-6 text-center text-gray-700">User Login</h3>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm border border-red-100">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                   className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                   className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded hover:bg-indigo-700 transition duration-200 shadow-sm">
            Sign In
          </button>
        </form>
        <div className="mt-6 text-center text-sm space-y-4">
          <div>
            <span className="text-gray-600">Don't have an account? </span>
            <Link href="/signup" className="text-indigo-600 hover:text-indigo-800 font-medium">Sign up</Link>
          </div>
          
          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Reviewer Quick Access</p>
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => login('alice@example.com', 'password')}
                className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded hover:bg-gray-200 transition duration-200 text-sm font-medium border border-gray-300"
              >
                Login as Demo User
              </button>
              <p className="text-[10px] text-gray-400 text-center -mt-1">Email: alice@example.com | Pass: password</p>
              
              <Link 
                href="/admin/login"
                className="w-full bg-indigo-50 text-indigo-700 py-2 px-4 rounded hover:bg-indigo-100 transition duration-200 text-sm font-bold border border-indigo-200 block"
              >
                Go to Admin Portal
              </Link>
            </div>
          </div>

          <div>
            <Link href="/" className="text-gray-500 hover:text-gray-800">&larr; Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
