"use client";

import * as React from "react";
import { useState } from "react";

interface OperationPlan {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  assignedTeam: string;
  budget: number;
  progress: number;
}

export default function OperationsPlanning() {
  const [plans] = useState<OperationPlan[]>([
    { id: 1, title: "Q1 Maintenance Schedule", description: "Routine maintenance for all zones", startDate: "2024-01-01", endDate: "2024-03-31", priority: "high", status: "in-progress", assignedTeam: "Maintenance", budget: 15000, progress: 65 },
    { id: 2, title: "Summer Event Preparation", description: "Prepare boulevard for summer events", startDate: "2024-05-01", endDate: "2024-06-30", priority: "medium", status: "planning", assignedTeam: "Events", budget: 25000, progress: 20 },
    { id: 3, title: "Security System Upgrade", description: "Upgrade CCTV and security systems", startDate: "2024-02-15", endDate: "2024-04-15", priority: "high", status: "in-progress", assignedTeam: "IT & Security", budget: 40000, progress: 45 },
  ]);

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
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'on-hold': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalPlans = plans.length;
  const activePlans = plans.filter(p => p.status === 'in-progress').length;
  const totalBudget = plans.reduce((sum, p) => sum + p.budget, 0);
  const avgProgress = plans.reduce((sum, p) => sum + p.progress, 0) / plans.length;

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Operations Planning</h2>
        <p className="text-muted-foreground mt-2">
          Plan, schedule, and manage operational activities for the boulevard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Total Plans</h3>
          <div className="text-3xl font-bold text-blue-900">{totalPlans}</div>
          <p className="text-sm text-blue-600">Active planning</p>
        </div>
        <div className="p-6 border rounded-lg bg-purple-50">
          <h3 className="font-medium text-purple-800 mb-2">In Progress</h3>
          <div className="text-3xl font-bold text-purple-900">{activePlans}</div>
          <p className="text-sm text-purple-600">Currently executing</p>
        </div>
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Total Budget</h3>
          <div className="text-3xl font-bold text-green-900">${totalBudget.toLocaleString()}</div>
          <p className="text-sm text-green-600">Allocated funds</p>
        </div>
        <div className="p-6 border rounded-lg bg-orange-50">
          <h3 className="font-medium text-orange-800 mb-2">Avg Progress</h3>
          <div className="text-3xl font-bold text-orange-900">{avgProgress.toFixed(0)}%</div>
          <p className="text-sm text-orange-600">Overall completion</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div key={plan.id} className="border rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg">{plan.title}</h3>
              <div className="flex flex-col gap-1">
                <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(plan.priority)}`}>
                  {plan.priority.charAt(0).toUpperCase() + plan.priority.slice(1)}
                </span>
                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(plan.status)}`}>
                  {plan.status.replace('-', ' ').charAt(0).toUpperCase() + plan.status.replace('-', ' ').slice(1)}
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600">{plan.description}</p>

            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium">Timeline:</span> {plan.startDate} to {plan.endDate}
              </div>
              <div className="text-sm">
                <span className="font-medium">Team:</span> {plan.assignedTeam}
              </div>
              <div className="text-sm">
                <span className="font-medium">Budget:</span> ${plan.budget.toLocaleString()}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{plan.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${plan.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-800 rounded hover:bg-blue-100 text-sm">
                View Details
              </button>
              <button className="flex-1 px-3 py-2 bg-green-50 text-green-800 rounded hover:bg-green-100 text-sm">
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Planning Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 bg-blue-50 text-blue-800 rounded-lg hover:bg-blue-100 text-left">
              Create New Plan
            </button>
            <button className="w-full p-3 bg-green-50 text-green-800 rounded-lg hover:bg-green-100 text-left">
              Schedule Resource Allocation
            </button>
            <button className="w-full p-3 bg-purple-50 text-purple-800 rounded-lg hover:bg-purple-100 text-left">
              Generate Planning Report
            </button>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Priority Distribution</h3>
          <div className="space-y-3">
            {['high', 'medium', 'low'].map((priority) => {
              const count = plans.filter(p => p.priority === priority).length;
              const percentage = plans.length > 0 ? (count / plans.length) * 100 : 0;
              const colorClass = priority === 'high' ? 'bg-red-600' : priority === 'medium' ? 'bg-yellow-600' : 'bg-green-600';

              return (
                <div key={priority} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize">{priority} Priority</span>
                    <span>{count} plans</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${colorClass} h-2 rounded-full`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}