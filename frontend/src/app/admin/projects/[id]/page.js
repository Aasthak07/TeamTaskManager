"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProjectDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  
  // New task form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchProject();
      fetchTasks();
      fetchAllUsers();
    }
  }, [id]);

  const fetchAllUsers = async () => {
    try {
      const res = await api.get('/users');
      setAllUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProject = async () => {
    try {
      const res = await api.get(`/projects/${id}`);
      setProject(res.data);
      if (res.data.users && res.data.users.length > 0) {
        setAssignedTo(res.data.users[0]._id);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load project');
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await api.get(`/tasks/project/${id}`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', {
        title,
        description,
        project: id,
        assignedTo: assignedTo || null,
        priority,
        dueDate
      });
      setTitle('');
      setDescription('');
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.error || 'Error creating task');
    }
  };

  if (!project) return <div className="p-6 text-center text-gray-500 mt-10">Loading project...</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/projects" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">&larr; Back to Projects</Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
        <p className="text-gray-600 mt-2">{project.description}</p>
        <div className="mt-4 flex gap-4">
          <span className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-700 font-medium">
            Team Members: {project.users.map(u => u.name).join(', ') || 'None'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4">Create New Task</h2>
            {error && <div className="text-red-500 text-sm mb-4 bg-red-50 p-2 rounded">{error}</div>}
            
            {allUsers.length === 0 ? (
              <p className="text-sm text-red-500 mb-4 bg-red-50 p-3 rounded">No users found in the system to assign tasks to.</p>
            ) : (
              <form onSubmit={handleCreateTask}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" rows="3" />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
                  <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="">-- Select User --</option>
                    {allUsers.map(u => (
                      <option key={u._id} value={u._id}>{u.name}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500">
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full border border-gray-300 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                </div>
                
                <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700 transition">
                  Create Task
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-bold">Project Tasks</h2>
          {tasks.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded border border-gray-200">No tasks created yet.</p>
          ) : (
            <div className="space-y-4">
              {tasks.map(task => (
                <div key={task._id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center hover:shadow-md transition">
                  <div>
                    <h3 className="text-md font-bold text-gray-900">{task.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    <div className="mt-2 text-xs text-gray-500 flex gap-3">
                      <span>Assignee: <span className="font-medium text-gray-800">{task.assignedTo?.name || 'Unassigned'}</span></span>
                      <span>Priority: <span className="font-medium text-gray-800">{task.priority}</span></span>
                      {task.dueDate && <span>Due: <span className="font-medium text-gray-800">{new Date(task.dueDate).toLocaleDateString()}</span></span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status}
                    </span>
                    {task.submissionFile && (
                      <a 
                        href={`${(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api').replace('/api', '')}/uploads/${task.submissionFile}`} 
                        download 
                        target="_blank" 
                        className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded border border-indigo-100 hover:bg-indigo-100"
                      >
                        Download Zip
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
