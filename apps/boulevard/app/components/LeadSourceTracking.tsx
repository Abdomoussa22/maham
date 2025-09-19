"use client";

import * as React from "react";
import { useState } from "react";

interface SourceData {
  source: string;
  leads: number;
  conversions: number;
  cost: number;
  roi: number;
}

export default function LeadSourceTracking() {
  const [sourceData] = useState<SourceData[]>([
    { source: "Website", leads: 45, conversions: 12, cost: 1200, roi: 280 },
    { source: "Social Media", leads: 38, conversions: 8, cost: 800, roi: 150 },
    { source: "Referrals", leads: 22, conversions: 9, cost: 200, roi: 450 },
    { source: "Email Campaign", leads: 31, conversions: 7, cost: 400, roi: 175 },
    { source: "Google Ads", leads: 56, conversions: 15, cost: 2000, roi: 220 },
  ]);

  const totalLeads = sourceData.reduce((sum, item) => sum + item.leads, 0);
  const totalConversions = sourceData.reduce((sum, item) => sum + item.conversions, 0);
  const totalCost = sourceData.reduce((sum, item) => sum + item.cost, 0);

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Lead Source Tracking</h2>
        <p className="text-muted-foreground mt-2">
          Track and analyze lead sources to optimize marketing strategies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800">Total Leads</h3>
          <div className="text-2xl font-bold text-blue-900">{totalLeads}</div>
        </div>
        <div className="p-4 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800">Total Conversions</h3>
          <div className="text-2xl font-bold text-green-900">{totalConversions}</div>
        </div>
        <div className="p-4 border rounded-lg bg-purple-50">
          <h3 className="font-medium text-purple-800">Total Cost</h3>
          <div className="text-2xl font-bold text-purple-900">${totalCost}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Source</th>
              <th className="text-left p-3">Leads</th>
              <th className="text-left p-3">Conversions</th>
              <th className="text-left p-3">Conversion Rate</th>
              <th className="text-left p-3">Cost</th>
              <th className="text-left p-3">ROI %</th>
              <th className="text-left p-3">Performance</th>
            </tr>
          </thead>
          <tbody>
            {sourceData.map((item, index) => {
              const conversionRate = ((item.conversions / item.leads) * 100).toFixed(1);
              return (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{item.source}</td>
                  <td className="p-3">{item.leads}</td>
                  <td className="p-3">{item.conversions}</td>
                  <td className="p-3">{conversionRate}%</td>
                  <td className="p-3">${item.cost}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      item.roi >= 300 ? 'bg-green-100 text-green-800' :
                      item.roi >= 200 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.roi}%
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${Math.min((item.leads / 60) * 100, 100)}%` }}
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
          <h3 className="text-lg font-semibold mb-4">Top Performing Sources</h3>
          <div className="space-y-2">
            {sourceData
              .sort((a, b) => b.roi - a.roi)
              .slice(0, 3)
              .map((item, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">{item.source}</span>
                  <span className="text-green-600">{item.roi}% ROI</span>
                </div>
              ))}
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Conversion Insights</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Overall Conversion Rate:</span>
              <span className="font-medium">{((totalConversions / totalLeads) * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Average Cost per Lead:</span>
              <span className="font-medium">${(totalCost / totalLeads).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Average Cost per Conversion:</span>
              <span className="font-medium">${(totalCost / totalConversions).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}