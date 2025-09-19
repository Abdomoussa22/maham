"use client";

import * as React from "react";
import { useState } from "react";

interface RentalAgreement {
  id: number;
  shopName: string;
  tenantName: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  status: 'active' | 'expired' | 'pending' | 'terminated';
  contractType: string;
}

export default function RentalAgreements() {
  const [agreements] = useState<RentalAgreement[]>([
    { id: 1, shopName: "Boutique Fashion", tenantName: "Sarah Johnson", startDate: "2024-01-01", endDate: "2024-12-31", monthlyRent: 2500, status: "active", contractType: "Annual" },
    { id: 2, shopName: "Tech Store", tenantName: "Mike Chen", startDate: "2023-06-01", endDate: "2024-05-31", monthlyRent: 3200, status: "pending", contractType: "Annual" },
    { id: 3, shopName: "Coffee Corner", tenantName: "Emily Rodriguez", startDate: "2023-03-01", endDate: "2023-12-31", monthlyRent: 1800, status: "expired", contractType: "Seasonal" },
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

  const activeAgreements = agreements.filter(a => a.status === 'active').length;
  const pendingAgreements = agreements.filter(a => a.status === 'pending').length;
  const totalRevenue = agreements.filter(a => a.status === 'active').reduce((sum, a) => sum + a.monthlyRent, 0);

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Rental Agreements</h2>
        <p className="text-muted-foreground mt-2">
          Manage rental contracts and lease agreements for boulevard shops
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Active Agreements</h3>
          <div className="text-3xl font-bold text-green-900">{activeAgreements}</div>
          <p className="text-sm text-green-600">Currently active</p>
        </div>
        <div className="p-6 border rounded-lg bg-yellow-50">
          <h3 className="font-medium text-yellow-800 mb-2">Pending Renewal</h3>
          <div className="text-3xl font-bold text-yellow-900">{pendingAgreements}</div>
          <p className="text-sm text-yellow-600">Needs attention</p>
        </div>
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Monthly Revenue</h3>
          <div className="text-3xl font-bold text-blue-900">${totalRevenue.toLocaleString()}</div>
          <p className="text-sm text-blue-600">Active contracts</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Shop Name</th>
              <th className="text-left p-3">Tenant</th>
              <th className="text-left p-3">Contract Period</th>
              <th className="text-left p-3">Monthly Rent</th>
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {agreements.map((agreement) => (
              <tr key={agreement.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{agreement.shopName}</td>
                <td className="p-3">{agreement.tenantName}</td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{agreement.startDate} to</div>
                    <div>{agreement.endDate}</div>
                  </div>
                </td>
                <td className="p-3">${agreement.monthlyRent.toLocaleString()}</td>
                <td className="p-3">{agreement.contractType}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(agreement.status)}`}>
                    {agreement.status.charAt(0).toUpperCase() + agreement.status.slice(1)}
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
          <h3 className="text-lg font-semibold mb-4">Contract Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 bg-blue-50 text-blue-800 rounded-lg hover:bg-blue-100 text-left">
              Create New Agreement
            </button>
            <button className="w-full p-3 bg-green-50 text-green-800 rounded-lg hover:bg-green-100 text-left">
              Renew Existing Contract
            </button>
            <button className="w-full p-3 bg-yellow-50 text-yellow-800 rounded-lg hover:bg-yellow-100 text-left">
              Generate Contract Report
            </button>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Expirations</h3>
          <div className="space-y-2">
            {agreements
              .filter(a => new Date(a.endDate) <= new Date(new Date().setMonth(new Date().getMonth() + 3)))
              .map((agreement) => (
                <div key={agreement.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">{agreement.shopName}</span>
                  <span className="text-sm text-gray-600">{agreement.endDate}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}