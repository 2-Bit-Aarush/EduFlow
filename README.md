# EduFlow – College Companion App

EduFlow is a full-stack college companion application designed to help students manage their **daily timetable**, **personal notes**, and **shared academic resources** in one place.

This project was built as a hands-on learning exercise to understand how a real-world full-stack application works beyond tutorials.

---

## 🚀 Features (Current State)

### ✅ Implemented
- **User Authentication**
  - Email & password based login/register
  - JWT-based authentication
- **Branch-based Timetable System**
  - Backend supports branch-wise (ECE / CSE) timetables
  - Data stored in SQLite
  - API endpoint to fetch timetable by day
- **Backend Architecture**
  - Node.js + Express
  - SQLite database
  - JWT auth middleware
  - Modular routes & controllers
- **Frontend (React + Vite)**
  - Onboarding flow (branch & semester selection)
  - Timetable UI structure
  - Notes & Library UI scaffolding

---

## ⚠️ Current Status / Known Issues

- The **backend APIs are functional** and correctly return timetable data when queried directly.
- The **frontend UI is partially wired** and currently does not consistently render timetable data.
- The project is in an **integration/debugging phase**, where frontend–backend communication issues are being resolved.
- Notes upload and shared library are present at UI level but not fully production-ready.

This repository reflects a **real development snapshot**, not a polished demo.

---

## 🧠 What I Learned From This Project

This project taught me far more than a “finished clone” ever could:

- How JWT authentication actually works in practice
- How frontend–backend integration can fail even when both sides “work”
- Debugging network, environment variables, ports, and routing
- Understanding Express middleware vs controllers
- Managing SQLite in a backend project
- Why real-world debugging is harder than writing code

I intentionally chose to push through these issues instead of restarting the project, to experience how real software problems are solved.

---

## 🛠 Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express
- **Database:** SQLite
- **Auth:** JWT
- **Tools:** VS Code, Thunder Client, Git

---

## 🔮 Planned Improvements

- Complete frontend ↔ backend data binding
- Improve timetable UI rendering
- Finalize notes upload & shared library
- Add error handling and loading states
- Convert into a PWA / mobile-first experience

---

## 📌 Note

This project is intentionally published in its current state to reflect the **real development journey**, including challenges faced during integration.

Progress > perfection.
