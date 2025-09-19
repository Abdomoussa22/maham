"use client";

import * as React from "react";
import { useState } from "react";

interface PartnerFile {
  id: number;
  partnerName: string;
  businessType: string;
  contactPerson: string;
  email: string;
  phone: string;
  status: 'active' | 'pending' | 'suspended' | 'terminated';
  joinDate: string;
  documentCount: number;
}

export default function PartnerFiles() {
  const [partners] = useState<PartnerFile[]>([
    { id: 1, partnerName: "Elite Fashion Group", businessType: "Retail", contactPerson: "Sarah Wilson", email: "sarah@elitefashion.com", phone: "+1234567890", status: "active", joinDate: "2023-03-15", documentCount: 12 },
    { id: 2, partnerName: "Tech Solutions LLC", businessType: "Technology", contactPerson: "Mike Chen", email: "mike@techsolutions.com", phone: "+1234567891", status: "active", joinDate: "2023-06-01", documentCount: 8 },
    { id: 3, partnerName: "Gourmet Delights", businessType: "Food & Beverage", contactPerson: "Emily Rodriguez", email: "emily@gourmet.com", phone: "+1234567892", status: "pending", joinDate: "2024-01-10", documentCount: 5 },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-orange-100 text-orange-800';
      case 'terminated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const activePartners = partners.filter(p => p.status === 'active').length;
  const pendingPartners = partners.filter(p => p.status === 'pending').length;
  const totalDocuments = partners.reduce((sum, p) => sum + p.documentCount, 0);

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Partner Files</h2>
        <p className="text-muted-foreground mt-2">
          Manage partner information, documents, and business relationships
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Active Partners</h3>
          <div className="text-3xl font-bold text-green-900">{activePartners}</div>
          <p className="text-sm text-green-600">Currently active</p>
        </div>
        <div className="p-6 border rounded-lg bg-yellow-50">
          <h3 className="font-medium text-yellow-800 mb-2">Pending Review</h3>
          <div className="text-3xl font-bold text-yellow-900">{pendingPartners}</div>
          <p className="text-sm text-yellow-600">Awaiting approval</p>
        </div>
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Total Documents</h3>
          <div className="text-3xl font-bold text-blue-900">{totalDocuments}</div>
          <p className="text-sm text-blue-600">Files on record</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Partner Name</th>
              <th className="text-left p-3">Business Type</th>
              <th className="text-left p-3">Contact Person</th>
              <th className="text-left p-3">Contact Info</th>
              <th className="text-left p-3">Documents</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((partner) => (
              <tr key={partner.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{partner.partnerName}</td>
                <td className="p-3">{partner.businessType}</td>
                <td className="p-3">{partner.contactPerson}</td>
                <td className="p-3">
                  <div className="text-sm">
                    <div>{partner.email}</div>
                    <div className="text-gray-500">{partner.phone}</div>
                  </div>
                </td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {partner.documentCount} files
                  </span>
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(partner.status)}`}>
                    {partner.status.charAt(0).toUpperCase() + partner.status.slice(1)}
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
          <h3 className="text-lg font-semibold mb-4">Partner Actions</h3>
          <div className="space-y-2">
            <button className="w-full p-3 bg-blue-50 text-blue-800 rounded-lg hover:bg-blue-100 text-left">
              Add New Partner
            </button>
            <button className="w-full p-3 bg-green-50 text-green-800 rounded-lg hover:bg-green-100 text-left">
              Upload Documents
            </button>
            <button className="w-full p-3 bg-purple-50 text-purple-800 rounded-lg hover:bg-purple-100 text-left">
              Generate Partner Report
            </button>
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-sm">New partner application</span>
              <span className="text-xs text-gray-500">2 days ago</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-sm">Document update - Elite Fashion</span>
              <span className="text-xs text-gray-500">1 week ago</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
              <span className="text-sm">Contract renewal - Tech Solutions</span>
              <span className="text-xs text-gray-500">2 weeks ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}