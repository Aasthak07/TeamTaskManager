"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await api.post('/projects', { title, description, users: selectedUsers });
      setTitle('');
      setDescription('');
      setSelectedUsers([]);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.error || 'Error creating project');
    }
  };

  const handleUserToggle = (userId) => {
    setSelectedUsers(prev => 
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Project Management</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4">Create New Project</h2>
            {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
            <form onSubmit={handleCreateProject}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" rows="3" />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Assign Users</label>
                <div className="max-h-40 overflow-y-auto border border-gray-200 rounded p-2 space-y-2">
                  {users.length === 0 ? <p className="text-xs text-gray-500">No users found</p> : users.map(user => (
                    <label key={user._id} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                      <input type="checkbox" checked={selectedUsers.includes(user._id)} onChange={() => handleUserToggle(user._id)} className="rounded text-indigo-600 focus:ring-indigo-500" />
                      {user.name} <span className="text-gray-400 text-xs">({user.email})</span>
                    </label>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700 transition">
                Create Project
              </button>
            </form>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-bold">Existing Projects</h2>
          {projects.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded border border-gray-200">No projects found. Create one to get started.</p>
          ) : (
            projects.map(project => (
              <div key={project._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                    <p className="text-gray-600 mt-1">{project.description}</p>
                    <div className="flex gap-4 mt-3 text-sm text-gray-500">
                      <span>Users Assigned: <span className="font-semibold text-gray-700">{project.users?.length || 0}</span></span>
                    </div>
                  </div>
                  <Link href={`/admin/projects/${project._id}`} className="bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm font-medium hover:bg-gray-200 transition">
                    Manage Tasks &rarr;
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
