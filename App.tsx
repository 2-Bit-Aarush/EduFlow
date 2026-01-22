
import React, { useState, useEffect } from 'react';
import { UserProfile, Note, Reminder, SharedNote } from './types';
import { MOCK_SHARED_NOTES } from './constants';
import Onboarding from './components/Onboarding';
import Navigation from './components/Navigation';
import Timetable from './components/Timetable';
import NotesSection from './components/NotesSection';
import Library from './components/Library';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('eduflow_profile');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState<'timetable' | 'notes' | 'library'>('timetable');
  const [personalNotes, setPersonalNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('eduflow_notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('eduflow_reminders');
    return saved ? JSON.parse(saved) : [];
  });
  const [sharedNotes, setSharedNotes] = useState<SharedNote[]>(MOCK_SHARED_NOTES);

  useEffect(() => {
    if (profile) localStorage.setItem('eduflow_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('eduflow_notes', JSON.stringify(personalNotes));
  }, [personalNotes]);

  useEffect(() => {
    localStorage.setItem('eduflow_reminders', JSON.stringify(reminders));
  }, [reminders]);

  if (!profile) {
    return <Onboarding onComplete={setProfile} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'timetable':
        return <Timetable branch={profile.branch} />;
      case 'notes':
        return (
          <NotesSection 
            notes={personalNotes} 
            setNotes={setPersonalNotes}
            reminders={reminders}
            setReminders={setReminders}
          />
        );
      case 'library':
        return (
          <Library 
            sharedNotes={sharedNotes} 
            setSharedNotes={setSharedNotes}
            userBranch={profile.branch}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pb-24 bg-gray-50 flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-indigo-600">EduFlow</h1>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{profile.branch} • Sem {profile.semester}</p>
        </div>
        <button 
          onClick={() => {
            if(confirm("Are you sure you want to reset your profile?")) {
              setProfile(null);
              localStorage.removeItem('eduflow_profile');
            }
          }}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 pt-4">
        {renderContent()}
      </main>

      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
