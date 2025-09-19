"use client";

import * as React from "react";
import { useState } from "react";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  segment: 'VIP' | 'Regular' | 'New';
  lastInteraction: string;
  totalSpent: number;
  loyaltyPoints: number;
}

export default function CustomerManagement() {
  const [customers] = useState<Customer[]>([
    { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "+1234567890", segment: "VIP", lastInteraction: "2024-01-15", totalSpent: 5420, loyaltyPoints: 1250 },
    { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "+1234567891", segment: "Regular", lastInteraction: "2024-01-12", totalSpent: 2100, loyaltyPoints: 420 },
    { id: 3, name: "Carol Davis", email: "carol@example.com", phone: "+1234567892", segment: "New", lastInteraction: "2024-01-10", totalSpent: 150, loyaltyPoints: 30 },
  ]);

  const [activeTab, setActiveTab] = useState<'customers' | 'segments' | 'loyalty'>('customers');

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'VIP': return 'bg-purple-100 text-purple-800';
      case 'Regular': return 'bg-blue-100 text-blue-800';
      case 'New': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-semibold">Customer Management</h2>
            <p className="text-muted-foreground mt-2">
              Comprehensive customer relationship management and engagement platform
            </p>
          </div>
        </div>

        <div className="flex space-x-4">
          {['customers', 'segments', 'loyalty'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-lg capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'customers' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3">Customer</th>
                <th className="text-left p-3">Contact</th>
                <th className="text-left p-3">Segment</th>
                <th className="text-left p-3">Total Spent</th>
                <th className="text-left p-3">Loyalty Points</th>
                <th className="text-left p-3">Last Interaction</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{customer.name}</td>
                  <td className="p-3">
                    <div className="text-sm">
                      <div>{customer.email}</div>
                      <div className="text-gray-500">{customer.phone}</div>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${getSegmentColor(customer.segment)}`}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="p-3">${customer.totalSpent.toLocaleString()}</td>
                  <td className="p-3">{customer.loyaltyPoints}</td>
                  <td className="p-3">{customer.lastInteraction}</td>
                  <td className="p-3">
                    <button className="text-blue-600 hover:text-blue-800 text-sm mr-2">
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-800 text-sm">
                      Contact
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'segments' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 border rounded-lg bg-purple-50">
            <h3 className="font-semibold text-purple-800 mb-2">VIP Customers</h3>
            <div className="text-3xl font-bold text-purple-900 mb-2">
              {customers.filter(c => c.segment === 'VIP').length}
            </div>
            <p className="text-sm text-purple-600">High-value customers</p>
          </div>
          <div className="p-6 border rounded-lg bg-blue-50">
            <h3 className="font-semibold text-blue-800 mb-2">Regular Customers</h3>
            <div className="text-3xl font-bold text-blue-900 mb-2">
              {customers.filter(c => c.segment === 'Regular').length}
            </div>
            <p className="text-sm text-blue-600">Returning customers</p>
          </div>
          <div className="p-6 border rounded-lg bg-green-50">
            <h3 className="font-semibold text-green-800 mb-2">New Customers</h3>
            <div className="text-3xl font-bold text-green-900 mb-2">
              {customers.filter(c => c.segment === 'New').length}
            </div>
            <p className="text-sm text-green-600">First-time customers</p>
          </div>
        </div>
      )}

      {activeTab === 'loyalty' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Top Loyalty Members</h3>
              <div className="space-y-2">
                {customers
                  .sort((a, b) => b.loyaltyPoints - a.loyaltyPoints)
                  .map((customer, index) => (
                    <div key={customer.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">{customer.name}</span>
                      <span className="text-blue-600">{customer.loyaltyPoints} pts</span>
                    </div>
                  ))}
              </div>
            </div>
            <div className="border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Loyalty Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Points Awarded:</span>
                  <span className="font-medium">{customers.reduce((sum, c) => sum + c.loyaltyPoints, 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Average Points per Customer:</span>
                  <span className="font-medium">{Math.round(customers.reduce((sum, c) => sum + c.loyaltyPoints, 0) / customers.length)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Revenue:</span>
                  <span className="font-medium">${customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}