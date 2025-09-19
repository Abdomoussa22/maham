"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import boulevardApi from "../services/boulevardApi";
import {
  BlvBoulevardShop,
  BlvBoulevardSeasonZone,
  BlvBoulevardShopCategory,
  BlvBoulevardShopStatus,
  CreateShopRequest
} from "../types/api";

export default function ShopManagement() {
  const [shops, setShops] = useState<BlvBoulevardShop[]>([]);
  const [zones, setZones] = useState<BlvBoulevardSeasonZone[]>([]);
  const [categories, setCategories] = useState<BlvBoulevardShopCategory[]>([]);
  const [statuses, setStatuses] = useState<BlvBoulevardShopStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingShop, setEditingShop] = useState<BlvBoulevardShop | null>(null);
  const [activeTab, setActiveTab] = useState<'shops' | 'categories' | 'statuses'>('shops');
  const [formData, setFormData] = useState<CreateShopRequest>({
    zone_id: 0,
    category_id: 0,
    status_id: 0,
    shop_name: "",
    shop_description: "",
    shop_area: 0,
    monthly_rent: 0,
    owner_name: "",
    owner_contact: "",
    owner_email: "",
    lease_start_date: "",
    lease_end_date: "",
    is_active: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [shopsResponse, zonesResponse, categoriesResponse, statusesResponse] = await Promise.all([
        boulevardApi.shops.getAll(),
        boulevardApi.zones.getAll(),
        boulevardApi.categories.getAll(),
        boulevardApi.statuses.getAll(),
      ]);
      setShops(shopsResponse.data);
      setZones(zonesResponse.data);
      setCategories(categoriesResponse.data);
      setStatuses(statusesResponse.data);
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
      if (editingShop) {
        await boulevardApi.shops.update(editingShop.id, formData);
      } else {
        await boulevardApi.shops.create(formData);
      }
      loadData();
      resetForm();
    } catch (err) {
      setError("Failed to save shop");
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this shop?")) {
      try {
        await boulevardApi.shops.delete(id);
        loadData();
      } catch (err) {
        setError("Failed to delete shop");
        console.error(err);
      }
    }
  };

  const handleEdit = (shop: BlvBoulevardShop) => {
    setEditingShop(shop);
    setFormData({
      zone_id: shop.zone_id,
      category_id: shop.category_id,
      status_id: shop.status_id,
      shop_name: shop.shop_name,
      shop_description: shop.shop_description || "",
      shop_area: shop.shop_area,
      monthly_rent: shop.monthly_rent,
      owner_name: shop.owner_name || "",
      owner_contact: shop.owner_contact || "",
      owner_email: shop.owner_email || "",
      lease_start_date: shop.lease_start_date || "",
      lease_end_date: shop.lease_end_date || "",
      is_active: shop.is_active,
    });
    setShowAddForm(true);
  };

  const resetForm = () => {
    setFormData({
      zone_id: 0,
      category_id: 0,
      status_id: 0,
      shop_name: "",
      shop_description: "",
      shop_area: 0,
      monthly_rent: 0,
      owner_name: "",
      owner_contact: "",
      owner_email: "",
      lease_start_date: "",
      lease_end_date: "",
      is_active: true,
    });
    setEditingShop(null);
    setShowAddForm(false);
  };

  if (loading) {
    return (
      <div className="rounded-2xl border bg-card p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading shops...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-semibold">Shop Management</h2>
            <p className="text-muted-foreground mt-2">
              Comprehensive management system for shops and retail spaces
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Shop
          </button>
        </div>

        <div className="flex space-x-4">
          {['shops', 'categories', 'statuses'].map((tab) => (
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

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {showAddForm && activeTab === 'shops' && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">
            {editingShop ? "Edit Shop" : "Add New Shop"}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Zone</label>
              <select
                value={formData.zone_id}
                onChange={(e) => setFormData({ ...formData, zone_id: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              >
                <option value={0}>Select Zone</option>
                {zones.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.zone_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              >
                <option value={0}>Select Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.category_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={formData.status_id}
                onChange={(e) => setFormData({ ...formData, status_id: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              >
                <option value={0}>Select Status</option>
                {statuses.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.status_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Shop Name</label>
              <input
                type="text"
                value={formData.shop_name}
                onChange={(e) => setFormData({ ...formData, shop_name: e.target.value })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.shop_description}
                onChange={(e) => setFormData({ ...formData, shop_description: e.target.value })}
                className="w-full p-2 border rounded-lg"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Shop Area (sqm)</label>
              <input
                type="number"
                value={formData.shop_area}
                onChange={(e) => setFormData({ ...formData, shop_area: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Monthly Rent</label>
              <input
                type="number"
                step="0.01"
                value={formData.monthly_rent}
                onChange={(e) => setFormData({ ...formData, monthly_rent: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Owner Name</label>
              <input
                type="text"
                value={formData.owner_name}
                onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Owner Contact</label>
              <input
                type="text"
                value={formData.owner_contact}
                onChange={(e) => setFormData({ ...formData, owner_contact: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Owner Email</label>
              <input
                type="email"
                value={formData.owner_email}
                onChange={(e) => setFormData({ ...formData, owner_email: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Lease Start Date</label>
              <input
                type="date"
                value={formData.lease_start_date}
                onChange={(e) => setFormData({ ...formData, lease_start_date: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Lease End Date</label>
              <input
                type="date"
                value={formData.lease_end_date}
                onChange={(e) => setFormData({ ...formData, lease_end_date: e.target.value })}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                />
                <span className="text-sm font-medium">Active</span>
              </label>
            </div>
            <div className="col-span-2 flex space-x-4">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {editingShop ? "Update" : "Create"} Shop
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

      {activeTab === 'shops' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shops.map((shop) => (
            <div key={shop.id} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">{shop.shop_name}</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(shop)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(shop.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {shop.shop_description}
              </p>
              <div className="text-sm space-y-1">
                <div>Area: {shop.shop_area} sqm</div>
                <div>Rent: ${shop.monthly_rent}/month</div>
                <div>Owner: {shop.owner_name}</div>
                <div className={`inline-block px-2 py-1 rounded text-xs ${
                  shop.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {shop.is_active ? 'Active' : 'Inactive'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div key={category.id} className="p-4 border rounded-lg">
              <h3 className="font-medium">{category.category_name}</h3>
              <p className="text-sm text-muted-foreground">
                {category.category_description}
              </p>
              <div className={`inline-block px-2 py-1 rounded text-xs mt-2 ${
                category.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {category.is_active ? 'Active' : 'Inactive'}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'statuses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statuses.map((status) => (
            <div key={status.id} className="p-4 border rounded-lg">
              <h3 className="font-medium">{status.status_name}</h3>
              <p className="text-sm text-muted-foreground">
                {status.status_description}
              </p>
              <div className={`inline-block px-2 py-1 rounded text-xs mt-2 ${
                status.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {status.is_active ? 'Active' : 'Inactive'}
              </div>
            </div>
          ))}
        </div>
      )}

      {((activeTab === 'shops' && shops.length === 0) ||
        (activeTab === 'categories' && categories.length === 0) ||
        (activeTab === 'statuses' && statuses.length === 0)) && !loading && (
        <div className="text-center py-8 text-muted-foreground">
          No {activeTab} found. Add your first {activeTab.slice(0, -1)} to get started.
        </div>
      )}
    </div>
  );
}