import React, { useState, useEffect } from 'react';
import { ClassSession, Branch } from '../types';
import { DAYS } from '../constants';

const API_URL = import.meta.env.VITE_API_URL;

interface TimetableProps {
  branch: Branch;
}

const Timetable: React.FC<TimetableProps> = ({ branch }) => {
  const currentDayIndex = new Date().getDay();
  const defaultDay = DAYS[currentDayIndex - 1] || DAYS[0];

  const [selectedDay, setSelectedDay] = useState(defaultDay);
  const [classes, setClasses] = useState<ClassSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTimetable = async () => {
      setLoading(true);
      setError('');

      try {
        const token = localStorage.getItem('token');

        const res = await fetch(
          `${API_URL}/api/timetable?day=${selectedDay}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error('Failed to fetch timetable');
        }

        const data = await res.json();
        setClasses(data);
      } catch (err) {
        setError('Could not load timetable');
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, [selectedDay]);

  return (
    <div className="space-y-6">
      {/* Day Selector */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold ${
              selectedDay === day
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-500'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading && <p className="text-sm text-gray-500">Loading…</p>}

      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && classes.length === 0 && (
        <div className="text-center py-20 opacity-70">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-lg font-bold">No classes today</h3>
        </div>
      )}

      <div className="space-y-4">
        {classes.map(session => (
          <div
            key={session.id}
            className="bg-white p-5 rounded-xl shadow border-l-4 border-indigo-600"
          >
            <div className="text-sm font-bold text-indigo-500">
              {session.startTime} – {session.endTime}
            </div>

            <h4 className="text-lg font-bold">{session.subject}</h4>

            <div className="text-xs text-gray-500">
              {session.faculty} • Room {session.room}
            </div>

            <div className="text-xs uppercase text-gray-400">
              {session.type}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timetable;
