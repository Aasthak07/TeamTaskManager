"use client";
import { useEffect, useState, use } from 'react';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';

export default function ProjectDetails({ params }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'Pending' });

  useEffect(() => {
    if (user && id) {
      fetchProjectData();
    }
  }, [user, id]);

  const fetchProjectData = async () => {
    try {
      const [projRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`)
      ]);
      setProject(projRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/tasks', { ...newTask, project: id });
      setTasks([...tasks, res.data]);
      setShowTaskModal(false);
      setNewTask({ title: '', description: '', status: 'Pending' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error(err);
      alert('Failed to update status. Make sure you are assigned to this task.');
    }
  };

  if (!project) return <div>Loading project...</div>;

  const isAdmin = user?.role === 'Admin';

  return (
    <div>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
        <p className="text-gray-600 mb-4">{project.description}</p>
        <div className="flex gap-4 text-sm text-gray-500">
          <span>Owner: {project.owner?.name}</span>
          <span>Members: {project.members?.length}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Tasks</h2>
        {isAdmin && (
          <button 
            onClick={() => setShowTaskModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm font-medium"
          >
            + Add Task
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-100">
        {tasks.map(task => (
          <div key={task._id} className="p-4 flex justify-between items-center hover:bg-gray-50">
            <div>
              <h4 className="font-medium text-gray-900">{task.title}</h4>
              <p className="text-sm text-gray-500">{task.description}</p>
              {task.assignedTo && <p className="text-xs text-indigo-600 mt-1">Assigned to: {task.assignedTo.name}</p>}
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                className={`text-sm border-0 rounded-md py-1.5 pl-3 pr-8 font-medium ${
                  task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}
                disabled={!isAdmin && (!task.assignedTo || task.assignedTo._id !== user?._id)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        ))}
        {tasks.length === 0 && <p className="p-6 text-center text-gray-500">No tasks found in this project.</p>}
      </div>

      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Create New Task</h2>
            <form onSubmit={handleCreateTask}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Title</label>
                <input type="text" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} required className="w-full px-3 py-2 border rounded" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} className="w-full px-3 py-2 border rounded"></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowTaskModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Add Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
