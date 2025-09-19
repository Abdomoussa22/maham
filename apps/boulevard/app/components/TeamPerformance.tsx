"use client";

import * as React from "react";
import { useState } from "react";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  performance: number;
  tasksCompleted: number;
  goalsAchieved: number;
  totalGoals: number;
}

export default function TeamPerformance() {
  const [teamMembers] = useState<TeamMember[]>([
    { id: 1, name: "Sarah Wilson", role: "Marketing Manager", performance: 92, tasksCompleted: 45, goalsAchieved: 8, totalGoals: 10 },
    { id: 2, name: "Mike Chen", role: "Sales Representative", performance: 88, tasksCompleted: 38, goalsAchieved: 7, totalGoals: 8 },
    { id: 3, name: "Emily Rodriguez", role: "Customer Service", performance: 95, tasksCompleted: 52, goalsAchieved: 9, totalGoals: 10 },
    { id: 4, name: "James Taylor", role: "Operations", performance: 85, tasksCompleted: 41, goalsAchieved: 6, totalGoals: 8 },
  ]);

  const avgPerformance = teamMembers.reduce((sum, member) => sum + member.performance, 0) / teamMembers.length;
  const totalTasks = teamMembers.reduce((sum, member) => sum + member.tasksCompleted, 0);
  const totalGoalsAchieved = teamMembers.reduce((sum, member) => sum + member.goalsAchieved, 0);
  const totalGoals = teamMembers.reduce((sum, member) => sum + member.totalGoals, 0);

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Team Performance</h2>
        <p className="text-muted-foreground mt-2">
          Monitor and analyze team performance metrics and productivity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Team Size</h3>
          <div className="text-3xl font-bold text-blue-900">{teamMembers.length}</div>
          <p className="text-sm text-blue-600">Active members</p>
        </div>
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Avg Performance</h3>
          <div className="text-3xl font-bold text-green-900">{avgPerformance.toFixed(0)}%</div>
          <p className="text-sm text-green-600">Overall rating</p>
        </div>
        <div className="p-6 border rounded-lg bg-purple-50">
          <h3 className="font-medium text-purple-800 mb-2">Tasks Completed</h3>
          <div className="text-3xl font-bold text-purple-900">{totalTasks}</div>
          <p className="text-sm text-purple-600">This month</p>
        </div>
        <div className="p-6 border rounded-lg bg-orange-50">
          <h3 className="font-medium text-orange-800 mb-2">Goals Achieved</h3>
          <div className="text-3xl font-bold text-orange-900">{totalGoalsAchieved}/{totalGoals}</div>
          <p className="text-sm text-orange-600">{((totalGoalsAchieved/totalGoals)*100).toFixed(0)}% completion</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Team Member</th>
              <th className="text-left p-3">Role</th>
              <th className="text-left p-3">Performance</th>
              <th className="text-left p-3">Tasks</th>
              <th className="text-left p-3">Goals</th>
              <th className="text-left p-3">Progress</th>
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((member) => {
              const goalProgress = (member.goalsAchieved / member.totalGoals) * 100;
              return (
                <tr key={member.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{member.name}</td>
                  <td className="p-3">{member.role}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      member.performance >= 90 ? 'bg-green-100 text-green-800' :
                      member.performance >= 80 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {member.performance}%
                    </span>
                  </td>
                  <td className="p-3">{member.tasksCompleted}</td>
                  <td className="p-3">{member.goalsAchieved}/{member.totalGoals}</td>
                  <td className="p-3">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${goalProgress}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Top Performers</h3>
          <div className="space-y-2">
            {teamMembers
              .sort((a, b) => b.performance - a.performance)
              .slice(0, 3)
              .map((member, index) => (
                <div key={member.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <span className="font-medium">{member.name}</span>
                    <div className="text-sm text-gray-600">{member.role}</div>
                  </div>
                  <span className="text-green-600 font-medium">{member.performance}%</span>
                </div>
              ))}
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Analytics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Highest Performance:</span>
              <span className="font-medium">{Math.max(...teamMembers.map(m => m.performance))}%</span>
            </div>
            <div className="flex justify-between">
              <span>Lowest Performance:</span>
              <span className="font-medium">{Math.min(...teamMembers.map(m => m.performance))}%</span>
            </div>
            <div className="flex justify-between">
              <span>Team Goal Completion:</span>
              <span className="font-medium">{((totalGoalsAchieved/totalGoals)*100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Avg Tasks per Member:</span>
              <span className="font-medium">{(totalTasks/teamMembers.length).toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}