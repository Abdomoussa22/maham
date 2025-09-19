"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import boulevardApi from "../services/boulevardApi";
import { BlvBoulevardSeason, BlvBoulevardSeasonZone, BlvBoulevardShop } from "../types/api";

interface AnalyticsData {
  totalSeasons: number;
  totalZones: number;
  totalShops: number;
  activeShops: number;
  totalRevenue: number;
  occupancyRate: number;
}

export default function AnalyticsReports() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalSeasons: 0,
    totalZones: 0,
    totalShops: 0,
    activeShops: 0,
    totalRevenue: 0,
    occupancyRate: 0,
  });
  const [seasons, setSeasons] = useState<BlvBoulevardSeason[]>([]);
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [shops, setShops] = useState<BlvBoulevardShop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadAnalytics();
  }, [dateRange]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [seasonsResponse, zonesResponse, shopsResponse] = await Promise.all([
        boulevardApi.seasons.getAll(),
        boulevardApi.zones.getAll(),
        boulevardApi.shops.getAll(),
      ]);

      const seasonsData = seasonsResponse.data;
      const zonesData = zonesResponse.data;
      const shopsData = shopsResponse.data;

      setSeasons(seasonsData);
      setZones(zonesData);
      setShops(shopsData);

      const activeShops = shopsData.filter(shop => shop.is_active).length;
      const totalRevenue = shopsData.reduce((sum, shop) => sum + shop.monthly_rent, 0);
      const occupiedShops = shopsData.filter(shop => shop.owner_name).length;
      const occupancyRate = shopsData.length > 0 ? (occupiedShops / shopsData.length) * 100 : 0;

      setAnalytics({
        totalSeasons: seasonsData.length,
        totalZones: zonesData.length,
        totalShops: shopsData.length,
        activeShops,
        totalRevenue,
        occupancyRate,
      });
    } catch (err) {
      setError("Failed to load analytics data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateReport = async (type: string) => {
    try {
      let reportData={
        data:[]
      };
      switch (type) {
        case 'revenue':
          // reportData = await boulevardApi.analytics.getRevenueReport(dateRange.startDate||'', dateRange.endDate);
          break;
        case 'occupancy':
          // reportData = await boulevardApi.analytics.getOccupancyReport();
          break;
        default:
          return;
      }

      const blob = new Blob([JSON.stringify(reportData.data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}_report_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(`Failed to generate ${type} report`);
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading analytics...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-semibold">Analytics & Reports</h2>
        <p className="text-muted-foreground mt-2">
          Comprehensive analytics and reporting dashboard for business insights
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium mb-2 text-blue-800">Total Seasons</h3>
          <div className="text-3xl font-bold text-blue-900">{analytics.totalSeasons}</div>
          <p className="text-sm text-blue-600 mt-1">Active seasons in system</p>
        </div>

        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium mb-2 text-green-800">Total Zones</h3>
          <div className="text-3xl font-bold text-green-900">{analytics.totalZones}</div>
          <p className="text-sm text-green-600 mt-1">Available zones</p>
        </div>

        <div className="p-6 border rounded-lg bg-purple-50">
          <h3 className="font-medium mb-2 text-purple-800">Total Shops</h3>
          <div className="text-3xl font-bold text-purple-900">{analytics.totalShops}</div>
          <p className="text-sm text-purple-600 mt-1">Registered shops</p>
        </div>

        <div className="p-6 border rounded-lg bg-yellow-50">
          <h3 className="font-medium mb-2 text-yellow-800">Active Shops</h3>
          <div className="text-3xl font-bold text-yellow-900">{analytics.activeShops}</div>
          <p className="text-sm text-yellow-600 mt-1">Currently active</p>
        </div>

        <div className="p-6 border rounded-lg bg-emerald-50">
          <h3 className="font-medium mb-2 text-emerald-800">Monthly Revenue</h3>
          <div className="text-3xl font-bold text-emerald-900">${analytics.totalRevenue.toLocaleString()}</div>
          <p className="text-sm text-emerald-600 mt-1">Total monthly income</p>
        </div>

        <div className="p-6 border rounded-lg bg-indigo-50">
          <h3 className="font-medium mb-2 text-indigo-800">Occupancy Rate</h3>
          <div className="text-3xl font-bold text-indigo-900">{analytics.occupancyRate.toFixed(1)}%</div>
          <p className="text-sm text-indigo-600 mt-1">Shops with tenants</p>
        </div>
      </div>

      <div className="border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Report Generation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2">Start Date</label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">End Date</label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              className="w-full p-2 border rounded-lg"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={loadAnalytics}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Refresh Data
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => generateReport('revenue')}
            className="p-4 border rounded-lg hover:bg-gray-50 text-left"
          >
            <h4 className="font-medium">Revenue Report</h4>
            <p className="text-sm text-muted-foreground">Download revenue analytics</p>
          </button>

          <button
            onClick={() => generateReport('occupancy')}
            className="p-4 border rounded-lg hover:bg-gray-50 text-left"
          >
            <h4 className="font-medium">Occupancy Report</h4>
            <p className="text-sm text-muted-foreground">Download occupancy statistics</p>
          </button>

          <button
            onClick={() => {
              const data = { seasons, zones, shops, analytics };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `full_report_${new Date().toISOString().split('T')[0]}.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
            }}
            className="p-4 border rounded-lg hover:bg-gray-50 text-left"
          >
            <h4 className="font-medium">Full Export</h4>
            <p className="text-sm text-muted-foreground">Download all data</p>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Seasons</h3>
          <div className="space-y-2">
            {seasons.slice(0, 5).map((season) => (
              <div key={season.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span className="font-medium">{season.name}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  season.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {season.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Zone Utilization</h3>
          <div className="space-y-2">
            {zones.slice(0, 5).map((zone) => {
              const zoneShops = shops.filter(shop => shop.zone_id === zone.id);
              const utilization = zone.max_shops > 0 ? (zoneShops.length / zone.max_shops) * 100 : 0;

              return (
                <div key={zone.id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{zone.zone_name}</span>
                    <span>{utilization.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${utilization}%` }}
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