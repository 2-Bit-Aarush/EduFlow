import React, { useState } from 'react';
import { UserProfile, Branch } from '../types';
import { BRANCHES } from '../constants';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const API_URL = import.meta.env.VITE_API_URL;
console.log('API_URL from env:', API_URL);


const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [branch, setBranch] = useState<Branch>(BRANCHES[0]);
  const [semester, setSemester] = useState(1);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // 1️⃣ Register user (no token expected here)
      const registerRes = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, branch, semester }),
      });

      if (!registerRes.ok) {
        const err = await registerRes.json();
        if (
          err.message !== 'User already exists' &&
          err.message !== 'Email already exists'
        ) {
          throw new Error('Registration failed');
        }
      }

      // 2️⃣ Login user to get token
      const loginRes = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const loginData = await loginRes.json();

      if (!loginData.token) {
        throw new Error('Login failed');
      }

      // 3️⃣ Store token
      localStorage.setItem('token', loginData.token);

      // 4️⃣ Save profile for UI
      onComplete({
        name,
        branch,
        semester,
      });
    } catch (err) {
      setError('Failed to authenticate. Check details and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 text-center max-w-md mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
        Welcome to EduFlow
      </h1>
      <p className="text-gray-500 mb-8">
        Create your account to access your timetable
      </p>

      <form onSubmit={handleSubmit} className="w-full space-y-4 text-left">
        <input
          required
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
        />

        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
        />

        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
        />

        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value as Branch)}
          className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
        >
          {BRANCHES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          max="8"
          value={semester}
          onChange={(e) => setSemester(parseInt(e.target.value))}
          className="w-full px-4 py-3 bg-gray-50 border rounded-xl"
        />

        {error && (
          <p className="text-sm text-red-500 font-medium">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl"
        >
          Get Started
        </button>
      </form>
    </div>
  );
};

export default Onboarding;
