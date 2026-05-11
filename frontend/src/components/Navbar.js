"use client";
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Folder, LogOut, Users } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-indigo-600">TaskFlow</span>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {user.isAdmin ? (
                <>
                  <Link href="/admin/dashboard" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    <LayoutDashboard className="w-4 h-4 mr-2" /> Admin Dashboard
                  </Link>
                  <Link href="/admin/projects" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    <Folder className="w-4 h-4 mr-2" /> Projects
                  </Link>
                  <Link href="/admin/users" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    <Users className="w-4 h-4 mr-2" /> Users
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    <LayoutDashboard className="w-4 h-4 mr-2" /> My Tasks
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                {user.name} <span className={`px-2 py-1 text-xs rounded-full ${user.isAdmin ? 'bg-red-100 text-red-800' : 'bg-indigo-100 text-indigo-800'}`}>{user.isAdmin ? 'admin' : 'user'}</span>
              </span>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-gray-500"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
