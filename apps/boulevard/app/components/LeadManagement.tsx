"use client";

import * as React from "react";
import { useState } from "react";

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  score: number;
  assignedTo: string;
  createdAt: string;
}

export default function LeadManagement() {
  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: "John Smith", email: "john@example.com", phone: "+1234567890", source: "Website", status: "new", score: 85, assignedTo: "Sarah", createdAt: "2024-01-15" },
    { id: 2, name: "Emma Johnson", email: "emma@example.com", phone: "+1234567891", source: "Referral", status: "qualified", score: 92, assignedTo: "Mike", createdAt: "2024-01-14" },
    { id: 3, name: "David Brown", email: "david@example.com", phone: "+1234567892", source: "Social Media", status: "contacted", score: 78, assignedTo: "Sarah", createdAt: "2024-01-13" },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newLead, setNewLead] = useState({ name: "", email: "", phone: "", source: "" });

  const addLead = () => {
    if (newLead.name && newLead.email) {
      setLeads([...leads, {
        id: Date.now(),
        ...newLead,
        status: 'new' as const,
        score: Math.floor(Math.random() * 100),
        assignedTo: "Unassigned",
        createdAt: new Date().toISOString().split('T')[0]
      }]);
      setNewLead({ name: "", email: "", phone: "", source: "" });
      setShowAddForm(false);
    }
  };

  const updateLeadStatus = (id: number, status: Lead['status']) => {
    setLeads(leads.map(lead => lead.id === id ? { ...lead, status } : lead));
  };

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Lead Management</h2>
          <p className="text-muted-foreground mt-2">
            Comprehensive lead management system for tracking and nurturing prospects
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Lead
        </button>
      </div>

      {showAddForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Add New Lead</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={newLead.name}
              onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="email"
              placeholder="Email"
              value={newLead.email}
              onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={newLead.phone}
              onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Source"
              value={newLead.source}
              onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <div className="col-span-2 flex space-x-2">
              <button onClick={addLead} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Add Lead
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Contact</th>
              <th className="text-left p-3">Source</th>
              <th className="text-left p-3">Score</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Assigned</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{lead.name}</td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{lead.email}</div>
                    <div className="text-gray-500">{lead.phone}</div>
                  </div>
                </td>
                <td className="p-3">{lead.source}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    lead.score >= 80 ? 'bg-green-100 text-green-800' :
                    lead.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {lead.score}
                  </span>
                </td>
                <td className="p-3">
                  <select
                    value={lead.status}
                    onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                    className="text-xs border rounded px-2 py-1"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                  </select>
                </td>
                <td className="p-3">{lead.assignedTo}</td>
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