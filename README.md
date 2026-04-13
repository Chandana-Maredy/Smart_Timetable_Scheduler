# Smart Timetable Scheduling System

## Overview
This project is a constraint-based academic timetable generator that uses Data Structures and Algorithms to create optimized, conflict-free schedules.

It models a real-world scheduling problem by considering subject credits, teacher availability, and time-slot constraints.

---

## Features
- Role-based system (Student / Teacher)
- Credit-based subject scheduling
- Teacher conflict avoidance
- Lab scheduling (multi-slot allocation)
- Timetable generation using constraint satisfaction
- Persistent storage using JSON

---

## Algorithms Used
- Backtracking (Constraint Satisfaction Problem)
- Greedy optimization for subject prioritization

---

## Tech Stack
- JavaScript (Node.js)
- DSA concepts
- JSON for storage

---

## Project Structure
- `server.js` → Backend server
- `scheduler.js` → Core scheduling logic
- `storage.js` → Data handling
- `subjects.json` → Subject data
- `timetables.json` → Generated schedules

---

## How to Run

1. Install dependencies:
