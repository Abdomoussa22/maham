"use client";

import * as React from "react";
import { useState } from "react";

interface Document {
  id: number;
  name: string;
  type: string;
  status: 'valid' | 'expiring' | 'expired';
  expiryDate: string;
  lastUpdated: string;
  version: string;
}

export default function ComplianceDocuments() {
  const [documents] = useState<Document[]>([
    { id: 1, name: "Business License", type: "License", status: "valid", expiryDate: "2024-12-31", lastUpdated: "2024-01-15", version: "1.2" },
    { id: 2, name: "Safety Certificate", type: "Certificate", status: "expiring", expiryDate: "2024-03-15", lastUpdated: "2024-01-10", version: "2.1" },
    { id: 3, name: "Insurance Policy", type: "Policy", status: "valid", expiryDate: "2024-11-20", lastUpdated: "2024-01-05", version: "1.0" },
    { id: 4, name: "Fire Safety Report", type: "Report", status: "expired", expiryDate: "2024-01-01", lastUpdated: "2023-12-15", version: "1.3" },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'bg-green-100 text-green-800';
      case 'expiring': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const validDocs = documents.filter(d => d.status === 'valid').length;
  const expiringDocs = documents.filter(d => d.status === 'expiring').length;
  const expiredDocs = documents.filter(d => d.status === 'expired').length;

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Compliance & Documents</h2>
        <p className="text-muted-foreground mt-2">
          Manage compliance requirements and document management system
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Valid Documents</h3>
          <div className="text-3xl font-bold text-green-900">{validDocs}</div>
          <p className="text-sm text-green-600">Up to date</p>
        </div>
        <div className="p-6 border rounded-lg bg-yellow-50">
          <h3 className="font-medium text-yellow-800 mb-2">Expiring Soon</h3>
          <div className="text-3xl font-bold text-yellow-900">{expiringDocs}</div>
          <p className="text-sm text-yellow-600">Needs attention</p>
        </div>
        <div className="p-6 border rounded-lg bg-red-50">
          <h3 className="font-medium text-red-800 mb-2">Expired</h3>
          <div className="text-3xl font-bold text-red-900">{expiredDocs}</div>
          <p className="text-sm text-red-600">Requires renewal</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Document Name</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Expiry Date</th>
              <th className="text-left p-3">Last Updated</th>
              <th className="text-left p-3">Version</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{doc.name}</td>
                <td className="p-3">{doc.type}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(doc.status)}`}>
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </span>
                </td>
                <td className="p-3">{doc.expiryDate}</td>
                <td className="p-3">{doc.lastUpdated}</td>
                <td className="p-3">v{doc.version}</td>
                <td className="p-3">
                  <button className="text-blue-600 hover:text-blue-800 text-sm mr-2">
                    View
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm">
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Updates</h3>
          <div className="space-y-2">
            {documents
              .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
              .slice(0, 3)
              .map((doc) => (
                <div key={doc.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">{doc.name}</span>
                  <span className="text-sm text-gray-600">{doc.lastUpdated}</span>
                </div>
              ))}
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Compliance Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 bg-blue-50 text-blue-800 rounded-lg hover:bg-blue-100 text-left">
              Upload New Document
            </button>
            <button className="w-full p-3 bg-green-50 text-green-800 rounded-lg hover:bg-green-100 text-left">
              Generate Compliance Report
            </button>
            <button className="w-full p-3 bg-yellow-50 text-yellow-800 rounded-lg hover:bg-yellow-100 text-left">
              Schedule Renewal Reminders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}