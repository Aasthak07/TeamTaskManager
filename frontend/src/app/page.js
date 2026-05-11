"use client";
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      if (user.isAdmin) {
        router.push('/admin/dashboard');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column - Hero Section */}
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Welcome to <span className="text-indigo-600">TaskFlow</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
            A comprehensive role-based project and task management system built to streamline team collaboration.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/login" className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-sm text-center">
              User Login
            </Link>
            <Link href="/admin/login" className="px-8 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition shadow-sm text-center">
              Admin Login
            </Link>
          </div>
        </div>

        {/* Right Column - Flowchart Documentation */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600"></div>
          
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">System Workflow</h2>
            <p className="text-sm text-gray-500 font-medium mt-1">Documentation for Employers & Evaluators</p>
          </div>
          
          <div className="relative border-l-2 border-indigo-100 ml-3 space-y-8">
            
            {/* Step 1 */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-50"></div>
              <h3 className="font-bold text-gray-900 text-lg">1. Employee Registration</h3>
              <p className="text-gray-600 text-sm mt-1">
                When a new employee creates an account via the User Sign Up page, their email ID is instantly securely registered into the backend system database.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-50"></div>
              <h3 className="font-bold text-gray-900 text-lg">2. Dynamic Task Delegation</h3>
              <p className="text-gray-600 text-sm mt-1">
                When the Admin creates a new project and attempts to assign a task, the system automatically fetches all registered users from the database. <span className="font-semibold text-indigo-600">The newly registered employee's email will instantly and automatically appear in the "Assign To" drop-down menu.</span>
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-50"></div>
              <h3 className="font-bold text-gray-900 text-lg">3. Personalized Dashboard</h3>
              <p className="text-gray-600 text-sm mt-1">
                Once the task is delegated by the Admin, the employee logs in and immediately sees the task populated on their personalized workspace, complete with priority and deadline tracking.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-green-500 ring-4 ring-green-50"></div>
              <h3 className="font-bold text-gray-900 text-lg">4. Final Submission</h3>
              <p className="text-gray-600 text-sm mt-1">
                The employee uploads their project files (.zip) directly to the task. The system securely routes the file and auto-updates the task status to <span className="font-medium text-green-600">Completed</span> across both Admin and User dashboards.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
