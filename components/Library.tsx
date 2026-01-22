
import React, { useState } from 'react';
import { SharedNote, Branch } from '../types';
import { BRANCHES } from '../constants';

interface LibraryProps {
  sharedNotes: SharedNote[];
  setSharedNotes: React.Dispatch<React.SetStateAction<SharedNote[]>>;
  userBranch: Branch;
}

const Library: React.FC<LibraryProps> = ({ sharedNotes, setSharedNotes, userBranch }) => {
  const [showUpload, setShowUpload] = useState(false);
  const [filter, setFilter] = useState<Branch | 'All'>('All');

  // Simple mock upload state
  const [uploadData, setUploadData] = useState({
    subject: '',
    topic: '',
    branch: userBranch as Branch,
    semester: 1,
    type: 'image' as 'image' | 'pdf'
  });

  const filteredNotes = sharedNotes.filter(n => filter === 'All' || n.branch === filter);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadData.subject || !uploadData.topic) return;

    const newNote: SharedNote = {
      id: Math.random().toString(36).substr(2, 9),
      uploaderName: 'Me',
      branch: uploadData.branch,
      subject: uploadData.subject,
      topic: uploadData.topic,
      semester: uploadData.semester,
      fileType: uploadData.type,
      fileUrl: `https://picsum.photos/400/500?random=${Math.random()}`,
      timestamp: Date.now()
    };

    setSharedNotes([newNote, ...sharedNotes]);
    setShowUpload(false);
    setUploadData({
        subject: '',
        topic: '',
        branch: userBranch as Branch,
        semester: 1,
        type: 'image'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 overflow-x-auto hide-scrollbar flex-1 mr-4">
          <button 
            onClick={() => setFilter('All')}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${filter === 'All' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-500'}`}
          >
            All Branches
          </button>
          {BRANCHES.map(b => (
            <button 
              key={b}
              onClick={() => setFilter(b)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${filter === b ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-500'}`}
            >
              {b}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setShowUpload(true)}
          className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 active:scale-90 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 pb-10">
        {filteredNotes.map(note => (
          <div key={note.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
            <div className="relative aspect-[3/4] bg-gray-100">
              <img src={note.fileUrl} alt={note.topic} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest shadow-sm ${note.fileType === 'pdf' ? 'bg-red-500 text-white' : 'bg-indigo-500 text-white'}`}>
                  {note.fileType}
                </span>
              </div>
            </div>
            <div className="p-3">
              <p className="text-[10px] text-indigo-600 font-bold uppercase mb-1 truncate">{note.subject}</p>
              <h5 className="text-xs font-bold text-gray-800 line-clamp-1 mb-2">{note.topic}</h5>
              <div className="flex items-center justify-between text-[9px] text-gray-400 font-medium">
                <span>By {note.uploaderName}</span>
                <span>Sem {note.semester}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 space-y-5 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Upload Notes</h3>
              <button onClick={() => setShowUpload(false)} className="text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleUpload} className="space-y-4">
              <input 
                required
                placeholder="Subject (e.g. Physics)"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-none outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500"
                value={uploadData.subject}
                onChange={e => setUploadData({...uploadData, subject: e.target.value})}
              />
              <input 
                required
                placeholder="Topic (e.g. Quantum Mechanics)"
                className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm border-none outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500"
                value={uploadData.topic}
                onChange={e => setUploadData({...uploadData, topic: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-3">
                <select 
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500"
                  value={uploadData.branch}
                  onChange={e => setUploadData({...uploadData, branch: e.target.value as Branch})}
                >
                  {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                <input 
                  type="number" 
                  min="1" max="8"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500"
                  value={uploadData.semester}
                  onChange={e => setUploadData({...uploadData, semester: parseInt(e.target.value)})}
                />
              </div>
              <div className="flex space-x-3">
                <button 
                  type="button"
                  onClick={() => setUploadData({...uploadData, type: 'image'})}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold border-2 transition-all ${uploadData.type === 'image' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-gray-100 text-gray-400'}`}
                >
                  Image
                </button>
                <button 
                    type="button"
                    onClick={() => setUploadData({...uploadData, type: 'pdf'})}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border-2 transition-all ${uploadData.type === 'pdf' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-gray-100 text-gray-400'}`}
                >
                  PDF
                </button>
              </div>
              
              <div className="border-2 border-dashed border-gray-200 rounded-2xl py-8 text-center bg-gray-50">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Tap to browse files</p>
                <input type="file" className="hidden" />
              </div>

              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100 active:scale-95 transition-transform"
              >
                Post to Library
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
