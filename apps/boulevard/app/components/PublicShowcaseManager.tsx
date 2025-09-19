"use client";

import * as React from "react";
import { useState } from "react";

interface ShowcaseEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  status: 'planned' | 'active' | 'completed';
  visitors: number;
}

export default function PublicShowcaseManager() {
  const [events, setEvents] = useState<ShowcaseEvent[]>([
    { id: 1, title: "Summer Fashion Show", date: "2024-06-15", location: "Central Plaza", status: "planned", visitors: 0 },
    { id: 2, title: "Tech Innovation Expo", date: "2024-05-20", location: "North Wing", status: "active", visitors: 150 },
    { id: 3, title: "Art Gallery Opening", date: "2024-04-10", location: "East Gallery", status: "completed", visitors: 320 },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", date: "", location: "" });

  const addEvent = () => {
    if (newEvent.title && newEvent.date && newEvent.location) {
      setEvents([...events, {
        id: Date.now(),
        ...newEvent,
        status: 'planned' as const,
        visitors: 0
      }]);
      setNewEvent({ title: "", date: "", location: "" });
      setShowAddForm(false);
    }
  };

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Public Showcase Manager</h2>
          <p className="text-muted-foreground mt-2">
            Manage public displays, exhibitions, and showcase events
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Event
        </button>
      </div>

      {showAddForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Add New Event</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Event Title"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="date"
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Location"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <div className="flex space-x-2">
              <button onClick={addEvent} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Add
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((event) => (
          <div key={event.id} className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">{event.title}</h3>
            <div className="text-sm space-y-1">
              <div>Date: {event.date}</div>
              <div>Location: {event.location}</div>
              <div>Visitors: {event.visitors}</div>
              <div className={`inline-block px-2 py-1 rounded text-xs ${
                event.status === 'planned' ? 'bg-yellow-100 text-yellow-800' :
                event.status === 'active' ? 'bg-green-100 text-green-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}