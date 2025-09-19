"use client";

import * as React from "react";
import { useState } from "react";

interface Task {
  id: number;
  title: string;
  description: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  category: 'maintenance' | 'security' | 'cleaning' | 'events' | 'administrative';
  dueDate: string;
  estimatedHours: number;
  actualHours?: number;
}

export default function TaskManagement() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "HVAC System Inspection", description: "Monthly inspection of all HVAC systems", assignee: "John Smith", priority: "high", status: "in-progress", category: "maintenance", dueDate: "2024-01-20", estimatedHours: 4, actualHours: 2 },
    { id: 2, title: "Security Camera Calibration", description: "Adjust and test all security cameras", assignee: "Sarah Wilson", priority: "medium", status: "pending", category: "security", dueDate: "2024-01-22", estimatedHours: 6 },
    { id: 3, title: "Common Area Deep Clean", description: "Deep cleaning of all common areas", assignee: "Mike Chen", priority: "medium", status: "completed", category: "cleaning", dueDate: "2024-01-18", estimatedHours: 8, actualHours: 7 },
    { id: 4, title: "Event Setup Planning", description: "Plan setup for upcoming fashion show", assignee: "Emily Rodriguez", priority: "high", status: "in-progress", category: "events", dueDate: "2024-01-25", estimatedHours: 12, actualHours: 5 },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assignee: "",
    priority: "medium" as const,
    category: "administrative" as const,
    dueDate: "",
    estimatedHours: 1
  });

  const updateTaskStatus = (id: number, status: Task['status']) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status } : task));
  };

  const addTask = () => {
    if (newTask.title && newTask.assignee) {
      setTasks([...tasks, {
        id: Date.now(),
        ...newTask,
        status: 'pending' as const,
        description: newTask.description || `${newTask.title} task`
      }]);
      setNewTask({ title: "", description: "", assignee: "", priority: "medium", category: "administrative", dueDate: "", estimatedHours: 1 });
      setShowAddForm(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      case 'security': return 'bg-purple-100 text-purple-800';
      case 'cleaning': return 'bg-cyan-100 text-cyan-800';
      case 'events': return 'bg-pink-100 text-pink-800';
      case 'administrative': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const overdueTasks = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length;

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Task Management</h2>
          <p className="text-muted-foreground mt-2">
            Assign, track, and manage operational tasks across all departments
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Task
        </button>
      </div>

      {showAddForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Add New Task</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Task Title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Assignee"
              value={newTask.assignee}
              onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <textarea
              placeholder="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="p-2 border rounded-lg col-span-2"
              rows={3}
            />
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
              className="p-2 border rounded-lg"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <select
              value={newTask.category}
              onChange={(e) => setNewTask({ ...newTask, category: e.target.value as any })}
              className="p-2 border rounded-lg"
            >
              <option value="administrative">Administrative</option>
              <option value="maintenance">Maintenance</option>
              <option value="security">Security</option>
              <option value="cleaning">Cleaning</option>
              <option value="events">Events</option>
            </select>
            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Estimated Hours"
              value={newTask.estimatedHours}
              onChange={(e) => setNewTask({ ...newTask, estimatedHours: Number(e.target.value) })}
              className="p-2 border rounded-lg"
            />
            <div className="col-span-2 flex space-x-2">
              <button onClick={addTask} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Add Task
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Total Tasks</h3>
          <div className="text-3xl font-bold text-blue-900">{totalTasks}</div>
          <p className="text-sm text-blue-600">All tasks</p>
        </div>
        <div className="p-6 border rounded-lg bg-purple-50">
          <h3 className="font-medium text-purple-800 mb-2">In Progress</h3>
          <div className="text-3xl font-bold text-purple-900">{inProgressTasks}</div>
          <p className="text-sm text-purple-600">Active tasks</p>
        </div>
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Completed</h3>
          <div className="text-3xl font-bold text-green-900">{completedTasks}</div>
          <p className="text-sm text-green-600">Finished tasks</p>
        </div>
        <div className="p-6 border rounded-lg bg-red-50">
          <h3 className="font-medium text-red-800 mb-2">Overdue</h3>
          <div className="text-3xl font-bold text-red-900">{overdueTasks}</div>
          <p className="text-sm text-red-600">Past due date</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Task</th>
              <th className="text-left p-3">Assignee</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Priority</th>
              <th className="text-left p-3">Due Date</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Hours</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  <div>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-sm text-gray-500">{task.description}</div>
                  </div>
                </td>
                <td className="p-3">{task.assignee}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(task.category)}`}>
                    {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
                  </span>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(task.priority)}`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </td>
                <td className="p-3">{task.dueDate}</td>
                <td className="p-3">
                  <select
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value as Task['status'])}
                    className={`text-xs border rounded px-2 py-1 ${getStatusColor(task.status)}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{task.actualHours || 0}/{task.estimatedHours}h</div>
                  </div>
                </td>
                <td className="p-3">
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}