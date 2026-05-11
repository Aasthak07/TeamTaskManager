"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';

export default function UserDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard', err);
      }
    };
    if (user && !user.isAdmin) {
      fetchDashboard();
    }
  }, [user]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
      // Refresh stats
      const res = await api.get('/dashboard');
      setStats(res.data);
    } catch (error) {
      alert('Error updating task status');
    }
  }

  const handleFileUpload = async (taskId, file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      await api.post(`/tasks/${taskId}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Refresh stats
      const res = await api.get('/dashboard');
      setStats(res.data);
      alert('Project submitted successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Error uploading file');
    }
  };

  if (!user || user.isAdmin) return <div className="text-center py-10">Access Denied</div>;
  if (!stats) return <div className="text-center py-10">Loading dashboard...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-gray-900">My Tasks Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Total Tasks</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Completed</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">In Progress</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.inProgress}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 border-l-4 border-l-red-500">
          <h3 className="text-gray-500 text-sm font-medium">Overdue</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">{stats.overdue}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold mb-4">My Assigned Tasks</h2>
        {stats.recentTasks.length === 0 ? (
          <p className="text-gray-500">You have no tasks assigned.</p>
        ) : (
          <div className="space-y-4">
            {stats.recentTasks.map(task => (
              <div key={task._id} className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-lg border border-gray-100">
                <div>
                  <h4 className="font-medium text-gray-900">{task.title}</h4>
                  <p className="text-sm text-gray-500">Priority: {task.priority} | Project: {task.project?.title || 'Unknown'}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <select 
                      value={task.status} 
                      onChange={(e) => handleStatusChange(task._id, e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="Todo">Todo</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  {task.status !== 'Completed' && (
                    <div className="flex items-center gap-2 mt-2">
                      <label className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded border border-indigo-100 hover:bg-indigo-100 cursor-pointer font-medium transition">
                        Upload .zip
                        <input type="file" accept=".zip" className="hidden" onChange={(e) => handleFileUpload(task._id, e.target.files[0])} />
                      </label>
                    </div>
                  )}
                  {task.status === 'Completed' && task.submissionFile && (
                    <span className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      File Submitted
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
