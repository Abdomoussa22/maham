"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import boulevardApi from "../services/boulevardApi";
import { BlvBoulevardSeasonZone, BlvBoulevardSeason, CreateZoneRequest } from "../types/api";

export default function ZoneManagement() {
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [seasons, setSeasons] = useState<BlvBoulevardSeason[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingZone, setEditingZone] = useState<BlvBoulevardSeasonZone | null>(null);
  const [formData, setFormData] = useState<CreateZoneRequest>({
    season_id: 0,
    zone_name: "",
    zone_description: "",
    zone_area: 0,
    max_shops: 0,
    rental_price_per_sqm: 0,
    is_available: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [zonesResponse, seasonsResponse] = await Promise.all([
        boulevardApi.zones.getAll(),
        boulevardApi.seasons.getAll(),
      ]);
      setZones(zonesResponse.data);
      setSeasons(seasonsResponse.data);
    } catch (err) {
      setError("Failed to load data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingZone) {
        await boulevardApi.zones.update(editingZone.id, formData);
      } else {
        await boulevardApi.zones.create(formData);
      }
      loadData();
      resetForm();
    } catch (err) {
      setError("Failed to save zone");
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this zone?")) {
      try {
        await boulevardApi.zones.delete(id);
        loadData();
      } catch (err) {
        setError("Failed to delete zone");
        console.error(err);
      }
    }
  };

  const handleEdit = (zone: BlvBoulevardSeasonZone) => {
    setEditingZone(zone);
    setFormData({
      season_id: zone.season_id,
      zone_name: zone.zone_name,
      zone_description: zone.zone_description || "",
      zone_area: zone.zone_area,
      max_shops: zone.max_shops,
      rental_price_per_sqm: zone.rental_price_per_sqm,
      is_available: zone.is_available,
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormData({
      season_id: 0,
      zone_name: "",
      zone_description: "",
      zone_area: 0,
      max_shops: 0,
      rental_price_per_sqm: 0,
      is_available: true,
    });
    setEditingZone(null);
    setShowAddForm(false);
  };

  if (loading) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading zones...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Zone Management</h2>
          <p className="text-muted-foreground mt-2">
            Manage and configure zones within the boulevard system
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Zone
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {showAddForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">
            {editingZone ? "Edit Zone" : "Add New Zone"}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Season</label>
              <select
                value={formData.season_id}
                onChange={(e) => setFormData({ ...formData, season_id: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              >
                <option value={0}>Select Season</option>
                {seasons.map((season) => (
                  <option key={season.id} value={season.id}>
                    {season.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Zone Name</label>
              <input
                type="text"
                value={formData.zone_name}
                onChange={(e) => setFormData({ ...formData, zone_name: e.target.value })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.zone_description}
                onChange={(e) => setFormData({ ...formData, zone_description: e.target.value })}
                className="w-full p-2 border rounded-lg"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Zone Area (sqm)</label>
              <input
                type="number"
                value={formData.zone_area}
                onChange={(e) => setFormData({ ...formData, zone_area: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Max Shops</label>
              <input
                type="number"
                value={formData.max_shops}
                onChange={(e) => setFormData({ ...formData, max_shops: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Rental Price per sqm</label>
              <input
                type="number"
                step="0.01"
                value={formData.rental_price_per_sqm}
                onChange={(e) => setFormData({ ...formData, rental_price_per_sqm: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.is_available}
                  onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                />
                <span className="text-sm font-medium">Available</span>
              </label>
            </div>
            <div className="col-span-2 flex space-x-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {editingZone ? "Update" : "Create"} Zone
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {zones.map((zone) => (
          <div key={zone.id} className="p-4 border rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-medium">{zone.zone_name}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(zone)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(zone.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {zone.zone_description}
            </p>
            <div className="text-sm space-y-1">
              <div>Area: {zone.zone_area} sqm</div>
              <div>Max Shops: {zone.max_shops}</div>
              <div>Price: ${zone.rental_price_per_sqm}/sqm</div>
              <div className={`inline-block px-2 py-1 rounded text-xs ${
                zone.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {zone.is_available ? 'Available' : 'Unavailable'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {zones.length === 0 && !loading && (
        <div className="text-center py-8 text-muted-foreground">
          No zones found. Add your first zone to get started.
        </div>
      )}
    </div>
  );
}