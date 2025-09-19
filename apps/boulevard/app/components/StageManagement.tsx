"use client";

import * as React from "react";
import { useState } from "react";

interface Stage {
  id: number;
  name: string;
  description: string;
  location: string;
  capacity: number;
  currentBooking?: string;
  status: 'available' | 'booked' | 'maintenance' | 'setup';
  nextEvent?: {
    name: string;
    date: string;
    time: string;
  };
  equipment: string[];
  pricePerHour: number;
}

export default function StageManagement() {
  const [stages] = useState<Stage[]>([
    {
      id: 1,
      name: "Main Stage",
      description: "Primary performance stage with full lighting and sound",
      location: "Central Plaza",
      capacity: 500,
      currentBooking: "Fashion Week Runway",
      status: "booked",
      nextEvent: { name: "Fashion Week Runway", date: "2024-01-25", time: "19:00" },
      equipment: ["Professional Lighting", "Sound System", "LED Backdrop", "Catwalk"],
      pricePerHour: 500
    },
    {
      id: 2,
      name: "Community Stage",
      description: "Smaller stage for community events and performances",
      location: "North Wing",
      capacity: 150,
      status: "available",
      equipment: ["Basic Lighting", "Microphone System", "Small Sound System"],
      pricePerHour: 200
    },
    {
      id: 3,
      name: "Exhibition Stage",
      description: "Multi-purpose stage for exhibitions and presentations",
      location: "East Gallery",
      capacity: 200,
      status: "maintenance",
      equipment: ["Projector", "Screen", "Basic Lighting", "Podium"],
      pricePerHour: 300
    }
  ]);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [bookingData, setBookingData] = useState({
    eventName: "",
    date: "",
    startTime: "",
    endTime: "",
    contactPerson: "",
    email: ""
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'booked': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-red-100 text-red-800';
      case 'setup': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const availableStages = stages.filter(s => s.status === 'available').length;
  const bookedStages = stages.filter(s => s.status === 'booked').length;
  const totalCapacity = stages.reduce((sum, s) => sum + s.capacity, 0);
  const averagePrice = stages.reduce((sum, s) => sum + s.pricePerHour, 0) / stages.length;

  const bookStage = () => {
    if (bookingData.eventName && bookingData.date && selectedStage) {
      // In a real app, this would make an API call
      console.log('Booking stage:', selectedStage, bookingData);
      setShowBookingForm(false);
      setBookingData({ eventName: "", date: "", startTime: "", endTime: "", contactPerson: "", email: "" });
      setSelectedStage(null);
    }
  };

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Stage Management</h2>
          <p className="text-muted-foreground mt-2">
            Manage stage bookings, equipment, and event scheduling
          </p>
        </div>
        <button
          onClick={() => setShowBookingForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Book Stage
        </button>
      </div>

      {showBookingForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Book a Stage</h3>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={selectedStage || ""}
              onChange={(e) => setSelectedStage(Number(e.target.value))}
              className="p-2 border rounded-lg"
            >
              <option value="">Select Stage</option>
              {stages.filter(s => s.status === 'available').map(stage => (
                <option key={stage.id} value={stage.id}>{stage.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Event Name"
              value={bookingData.eventName}
              onChange={(e) => setBookingData({ ...bookingData, eventName: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="date"
              value={bookingData.date}
              onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="time"
              placeholder="Start Time"
              value={bookingData.startTime}
              onChange={(e) => setBookingData({ ...bookingData, startTime: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="time"
              placeholder="End Time"
              value={bookingData.endTime}
              onChange={(e) => setBookingData({ ...bookingData, endTime: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Contact Person"
              value={bookingData.contactPerson}
              onChange={(e) => setBookingData({ ...bookingData, contactPerson: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="email"
              placeholder="Email"
              value={bookingData.email}
              onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <div className="col-span-2 flex space-x-2">
              <button onClick={bookStage} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Book Stage
              </button>
              <button onClick={() => setShowBookingForm(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-6 border rounded-lg bg-green-50">
          <h3 className="font-medium text-green-800 mb-2">Available</h3>
          <div className="text-3xl font-bold text-green-900">{availableStages}</div>
          <p className="text-sm text-green-600">Ready to book</p>
        </div>
        <div className="p-6 border rounded-lg bg-blue-50">
          <h3 className="font-medium text-blue-800 mb-2">Booked</h3>
          <div className="text-3xl font-bold text-blue-900">{bookedStages}</div>
          <p className="text-sm text-blue-600">Currently reserved</p>
        </div>
        <div className="p-6 border rounded-lg bg-purple-50">
          <h3 className="font-medium text-purple-800 mb-2">Total Capacity</h3>
          <div className="text-3xl font-bold text-purple-900">{totalCapacity}</div>
          <p className="text-sm text-purple-600">Maximum attendees</p>
        </div>
        <div className="p-6 border rounded-lg bg-orange-50">
          <h3 className="font-medium text-orange-800 mb-2">Avg Rate</h3>
          <div className="text-3xl font-bold text-orange-900">${averagePrice}</div>
          <p className="text-sm text-orange-600">Per hour</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stages.map((stage) => (
          <div key={stage.id} className="border rounded-lg p-6 space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-lg">{stage.name}</h3>
              <span className={`px-2 py-1 rounded text-xs ${getStatusColor(stage.status)}`}>
                {stage.status.charAt(0).toUpperCase() + stage.status.slice(1)}
              </span>
            </div>

            <p className="text-sm text-gray-600">{stage.description}</p>

            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium">Location:</span> {stage.location}
              </div>
              <div className="text-sm">
                <span className="font-medium">Capacity:</span> {stage.capacity} people
              </div>
              <div className="text-sm">
                <span className="font-medium">Rate:</span> ${stage.pricePerHour}/hour
              </div>
            </div>

            {stage.currentBooking && (
              <div className="p-3 bg-blue-50 rounded">
                <div className="text-sm font-medium text-blue-800">Current Booking</div>
                <div className="text-sm text-blue-600">{stage.currentBooking}</div>
                {stage.nextEvent && (
                  <div className="text-xs text-blue-500 mt-1">
                    {stage.nextEvent.date} at {stage.nextEvent.time}
                  </div>
                )}
              </div>
            )}

            <div>
              <div className="text-sm font-medium mb-2">Equipment Available:</div>
              <div className="flex flex-wrap gap-1">
                {stage.equipment.map((item, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-800 rounded hover:bg-blue-100 text-sm">
                View Schedule
              </button>
              {stage.status === 'available' && (
                <button
                  onClick={() => {
                    setSelectedStage(stage.id);
                    setShowBookingForm(true);
                  }}
                  className="flex-1 px-3 py-2 bg-green-50 text-green-800 rounded hover:bg-green-100 text-sm"
                >
                  Book Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}