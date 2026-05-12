"use client";
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Shield } from 'lucide-react';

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
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Shield className="w-6 h-6 text-indigo-600" />
              Project Workflow
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">Full-Cycle Task Management System</p>
          </div>
          
          <div className="relative border-l-2 border-indigo-100 ml-4 space-y-10">
            
            {/* Step 1 */}
            <div className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-indigo-600 ring-4 ring-indigo-50 flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">1</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-none">Admin & User Roles</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Secure authentication with role-based access. <span className="text-indigo-600 font-medium">Admins</span> manage the entire ecosystem, while <span className="text-indigo-600 font-medium">Users</span> focus on their assigned workspace.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-indigo-600 ring-4 ring-indigo-50 flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">2</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-none">Centralized Management</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Admins create projects and manage the team via the <span className="font-semibold italic">User Management</span> panel. All newly registered members are automatically indexed for task delegation.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-indigo-600 ring-4 ring-indigo-50 flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">3</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-none">Smart Task Delegation</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Assign tasks with specific priorities, deadlines, and descriptions. Assigned users receive instant updates on their personalized dashboards.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-green-500 ring-4 ring-green-50 flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">4</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-none">Delivery & Tracking</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Users submit work by uploading project files directly. Statuses sync automatically, allowing for real-time progress tracking across the entire team.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
