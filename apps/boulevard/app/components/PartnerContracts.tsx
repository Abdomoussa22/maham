"use client";

import * as React from "react";
import { useState } from "react";

interface PartnerContract {
  id: number;
  contractNumber: string;
  partnerName: string;
  contractType: 'Partnership' | 'Service Agreement' | 'Franchise' | 'Distribution';
  startDate: string;
  endDate: string;
  value: number;
  status: 'active' | 'pending' | 'expired' | 'terminated';
  renewalDate?: string;
}

export default function PartnerContracts() {
  const [contracts] = useState<PartnerContract[]>([
    { id: 1, contractNumber: "PC-2024-001", partnerName: "Elite Fashion Group", contractType: "Partnership", startDate: "2024-01-01", endDate: "2024-12-31", value: 50000, status: "active" },
    { id: 2, contractNumber: "PC-2024-002", partnerName: "Tech Solutions LLC", contractType: "Service Agreement", startDate: "2024-03-01", endDate: "2025-02-28", value: 75000, status: "active" },
    { id: 3, contractNumber: "PC-2023-015", partnerName: "Gourmet Delights", contractType: "Franchise", startDate: "2023-06-01", endDate: "2024-05-31", value: 30000, status: "pending", renewalDate: "2024-04-01" },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      case 'terminated': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Partnership': return 'bg-blue-100 text-blue-800';
      case 'Service Agreement': return 'bg-purple-100 text-purple-800';
      case 'Franchise': return 'bg-orange-100 text-orange-800';
      case 'Distribution': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const activeContracts = contracts.filter(c => c.status === 'active').length;
  const totalValue = contracts.filter(c => c.status === 'active').reduce((sum, c) => sum + c.value, 0);
  const pendingRenewals = contracts.filter(c => c.status === 'pending').length;

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Partner Contracts</h2>
        <p className="text-muted-foreground mt-2">
          Manage partner contracts, agreements, and legal documentation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Active Contracts</h3>
          <div className="text-3xl font-bold text-green-900">{activeContracts}</div>
          <p className="text-sm text-green-600">Currently active</p>
        </div>
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Total Value</h3>
          <div className="text-3xl font-bold text-blue-900">${totalValue.toLocaleString()}</div>
          <p className="text-sm text-blue-600">Active contracts</p>
        </div>
        <div className="p-6 border rounded-lg bg-yellow-50">
          <h3 className="font-medium text-yellow-800 mb-2">Pending Renewals</h3>
          <div className="text-3xl font-bold text-yellow-900">{pendingRenewals}</div>
          <p className="text-sm text-yellow-600">Needs attention</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Contract #</th>
              <th className="text-left p-3">Partner</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Period</th>
              <th className="text-left p-3">Value</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((contract) => (
              <tr key={contract.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{contract.contractNumber}</td>
                <td className="p-3">{contract.partnerName}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getTypeColor(contract.contractType)}`}>
                    {contract.contractType}
                  </span>
                </td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{contract.startDate}</div>
                    <div className="text-gray-500">to {contract.endDate}</div>
                  </div>
                </td>
                <td className="p-3">${contract.value.toLocaleString()}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(contract.status)}`}>
                    {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                  </span>
                </td>
                <td className="p-3">
                  <button className="text-blue-600 hover:text-blue-800 text-sm mr-2">
                    View
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Contract Management</h3>
          <div className="space-y-2">
            <button className="w-full p-3 bg-blue-50 text-blue-800 rounded-lg hover:bg-blue-100 text-left">
              Create New Contract
            </button>
            <button className="w-full p-3 bg-green-50 text-green-800 rounded-lg hover:bg-green-100 text-left">
              Renew Contract
            </button>
            <button className="w-full p-3 bg-purple-50 text-purple-800 rounded-lg hover:bg-purple-100 text-left">
              Generate Contract Report
            </button>
            <button className="w-full p-3 bg-orange-50 text-orange-800 rounded-lg hover:bg-orange-100 text-left">
              Export Legal Documents
            </button>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Contract Types</h3>
          <div className="space-y-3">
            {['Partnership', 'Service Agreement', 'Franchise', 'Distribution'].map((type) => {
              const count = contracts.filter(c => c.contractType === type).length;
              const percentage = contracts.length > 0 ? (count / contracts.length) * 100 : 0;

              return (
                <div key={type} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{type}</span>
                    <span>{count} contracts</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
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