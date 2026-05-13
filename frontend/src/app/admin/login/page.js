"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { adminLogin } = useAuth();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminLogin(email, password);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 border border-gray-200 rounded-lg shadow-xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Admin Portal</h2>
          <p className="text-gray-500 mt-2">Sign in to manage projects and users</p>
        </div>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm border border-red-200">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                   className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-800" />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                   className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-800" />
          </div>
          <button type="submit" className="w-full bg-gray-800 text-white font-bold py-3 px-4 rounded hover:bg-gray-900 transition duration-200">
            Sign In as Admin
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 text-center">Reviewer Quick Access</p>
          <button 
            onClick={() => adminLogin('admin@example.com', 'password')}
            className="w-full bg-amber-50 text-amber-800 py-2 px-4 rounded hover:bg-amber-100 transition duration-200 text-sm font-bold border border-amber-200"
          >
            Login as Demo Admin
          </button>
          <p className="text-[10px] text-gray-400 text-center mt-1">Email: admin@example.com | Pass: password</p>
        </div>

        <div className="mt-6 text-center text-sm">
          <Link href="/login" className="text-indigo-600 hover:text-indigo-800 font-medium mr-4">User Login</Link>
          <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium">&larr; Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
