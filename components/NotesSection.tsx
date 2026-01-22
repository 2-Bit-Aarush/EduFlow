
import React, { useState } from 'react';
import { Note, Reminder } from '../types';

interface NotesSectionProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  reminders: Reminder[];
  setReminders: React.Dispatch<React.SetStateAction<Reminder[]>>;
}

const NotesSection: React.FC<NotesSectionProps> = ({ notes, setNotes, reminders, setReminders }) => {
  const [view, setView] = useState<'notes' | 'reminders'>('notes');
  const [newNote, setNewNote] = useState('');
  const [newReminder, setNewReminder] = useState('');

  const addNote = () => {
    if (!newNote.trim()) return;
    const note: Note = {
      id: Math.random().toString(36).substr(2, 9),
      content: newNote,
      timestamp: Date.now()
    };
    setNotes([note, ...notes]);
    setNewNote('');
  };

  const addReminder = () => {
    if (!newReminder.trim()) return;
    const reminder: Reminder = {
      id: Math.random().toString(36).substr(2, 9),
      title: newReminder,
      completed: false
    };
    setReminders([reminder, ...reminders]);
    setNewReminder('');
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-1.5 rounded-2xl shadow-sm flex">
        <button 
          onClick={() => setView('notes')}
          className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${view === 'notes' ? 'bg-indigo-600 text-white shadow' : 'text-gray-500'}`}
        >
          Notes
        </button>
        <button 
          onClick={() => setView('reminders')}
          className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${view === 'reminders' ? 'bg-indigo-600 text-white shadow' : 'text-gray-500'}`}
        >
          Reminders
        </button>
      </div>

      {view === 'notes' ? (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm space-y-3">
            <textarea 
              placeholder="Take a quick note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full h-24 p-0 border-none outline-none resize-none text-gray-700 text-sm"
            />
            <button 
              onClick={addNote}
              className="w-full bg-indigo-50 text-indigo-600 font-bold py-2 rounded-xl text-sm transition-colors hover:bg-indigo-100"
            >
              Save Note
            </button>
          </div>

          <div className="space-y-3">
            {notes.map(note => (
              <div key={note.id} className="bg-white p-4 rounded-2xl shadow-sm relative group border border-gray-50">
                <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{note.content}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400 font-medium">
                    {new Date(note.timestamp).toLocaleDateString()} at {new Date(note.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <button onClick={() => deleteNote(note.id)} className="text-red-400 hover:text-red-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            {notes.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-10 italic">No notes yet. Start writing!</p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center space-x-3">
            <input 
              type="text" 
              placeholder="New task..."
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addReminder()}
              className="flex-1 text-sm text-gray-700 outline-none"
            />
            <button 
              onClick={addReminder}
              className="bg-indigo-600 text-white p-2 rounded-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          <div className="space-y-2">
            {reminders.map(rem => (
              <div key={rem.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between group">
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => toggleReminder(rem.id)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${rem.completed ? 'bg-green-500 border-green-500' : 'border-gray-200'}`}
                  >
                    {rem.completed && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span className={`text-sm ${rem.completed ? 'text-gray-400 line-through' : 'text-gray-700 font-medium'}`}>{rem.title}</span>
                </div>
                <button 
                  onClick={() => deleteReminder(rem.id)}
                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
            {reminders.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-10 italic">Your to-do list is empty. Take a break!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesSection;
