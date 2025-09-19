"use client";

import * as React from "react";
import { useState } from "react";

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  duration: number;
  room: string;
  attendees: string[];
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

export default function MeetingSchedule() {
  const [meetings, setMeetings] = useState<Meeting[]>([
    { id: 1, title: "Weekly Team Standup", date: "2024-01-16", time: "09:00", duration: 30, room: "Conference Room A", attendees: ["Sarah", "Mike", "Emily"], status: "scheduled" },
    { id: 2, title: "Q1 Planning Session", date: "2024-01-16", time: "14:00", duration: 120, room: "Board Room", attendees: ["Sarah", "James", "Emily", "Mike"], status: "scheduled" },
    { id: 3, title: "Client Presentation", date: "2024-01-15", time: "11:00", duration: 60, room: "Meeting Room B", attendees: ["Sarah", "Mike"], status: "completed" },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    title: "",
    date: "",
    time: "",
    duration: 60,
    room: "",
    attendees: ""
  });

  const addMeeting = () => {
    if (newMeeting.title && newMeeting.date && newMeeting.time) {
      setMeetings([...meetings, {
        id: Date.now(),
        ...newMeeting,
        attendees: newMeeting.attendees.split(',').map(a => a.trim()).filter(a => a),
        status: 'scheduled' as const
      }]);
      setNewMeeting({ title: "", date: "", time: "", duration: 60, room: "", attendees: "" });
      setShowAddForm(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const todayMeetings = meetings.filter(m => m.date === new Date().toISOString().split('T')[0]);
  const upcomingMeetings = meetings.filter(m => new Date(m.date) > new Date() && m.status === 'scheduled');

  return (
    <div className="rounded-2xl border bg-card p-6 space-y-6">
      <div className="border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Meeting Schedule</h2>
          <p className="text-muted-foreground mt-2">
            Schedule, manage, and track meetings and appointments
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Schedule Meeting
        </button>
      </div>

      {showAddForm && (
        <div className="border rounded-lg p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Schedule New Meeting</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Meeting Title"
              value={newMeeting.title}
              onChange={(e) => setNewMeeting({ ...newMeeting, title: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="date"
              value={newMeeting.date}
              onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="time"
              value={newMeeting.time}
              onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Duration (minutes)"
              value={newMeeting.duration}
              onChange={(e) => setNewMeeting({ ...newMeeting, duration: Number(e.target.value) })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Room"
              value={newMeeting.room}
              onChange={(e) => setNewMeeting({ ...newMeeting, room: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Attendees (comma separated)"
              value={newMeeting.attendees}
              onChange={(e) => setNewMeeting({ ...newMeeting, attendees: e.target.value })}
              className="p-2 border rounded-lg"
            />
            <div className="col-span-2 flex space-x-2">
              <button onClick={addMeeting} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Schedule
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Today's Meetings</h3>
          <div className="space-y-2">
            {todayMeetings.length > 0 ? (
              todayMeetings.map((meeting) => (
                <div key={meeting.id} className="p-3 bg-gray-50 rounded">
                  <div className="font-medium">{meeting.title}</div>
                  <div className="text-sm text-gray-600">
                    {meeting.time} - {meeting.room} ({meeting.duration} min)
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Attendees: {meeting.attendees.join(', ')}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No meetings scheduled for today</p>
            )}
          </div>
        </div>

        <div className="border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Meetings</h3>
          <div className="space-y-2">
            {upcomingMeetings.length > 0 ? (
              upcomingMeetings.slice(0, 5).map((meeting) => (
                <div key={meeting.id} className="p-3 bg-gray-50 rounded">
                  <div className="font-medium">{meeting.title}</div>
                  <div className="text-sm text-gray-600">
                    {meeting.date} at {meeting.time} - {meeting.room}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming meetings</p>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left p-3">Meeting</th>
              <th className="text-left p-3">Date & Time</th>
              <th className="text-left p-3">Duration</th>
              <th className="text-left p-3">Room</th>
              <th className="text-left p-3">Attendees</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {meetings.map((meeting) => (
              <tr key={meeting.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{meeting.title}</td>
                <td className="p-3">{meeting.date} {meeting.time}</td>
                <td className="p-3">{meeting.duration} min</td>
                <td className="p-3">{meeting.room}</td>
                <td className="p-3">{meeting.attendees.join(', ')}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(meeting.status)}`}>
                    {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}