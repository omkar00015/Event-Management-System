# Event Management App

A full-stack **Event Management application** built with:

- [Next.js](https://nextjs.org/) (frontend)
- [shadcn/ui](https://ui.shadcn.com/) (UI components)
- [Express.js](https://expressjs.com/) (backend)
- [SQLite](https://www.sqlite.org/) (database)

This app allows users to create events, register attendees, and manage event capacity with validation rules.

---

## Features

### Event Management
- **POST /events**  
  Create a new event with the following fields:
  - `name` (string)  
  - `location` (string)  
  - `start_time` (datetime)  
  - `end_time` (datetime)  
  - `max_capacity` (number)  

- **GET /events**  
  List all upcoming events.

### Attendee Management
- **POST /events/{event_id}/register**  
  Register an attendee for a specific event with:
  - `name` (string)  
  - `email` (string)  

  Prevents overbooking (does not exceed `max_capacity`).  
  Prevents duplicate registrations for the same email in the same event.  

- **GET /events/{event_id}/attendees**  
  Returns all registered attendees for a given event.

---

## Tech Stack

- **Frontend**: Next.js + TypeScript + shadcn/ui  
- **Backend**: Express.js  
- **Database**: SQLite (simple and file-based for persistence)  

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/event-management-app.git
cd event-management-app

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

### Run backend (Express + SQLite)
cd backend
npm run dev

### Run frontend (Next.js)
cd frontend
npm run dev

### Example Api Requests 
### Create Event  
POST /events
Content-Type: application/json

{
  "name": "Tech Meetup",
  "location": "New York",
  "start_time": "2025-09-15T10:00:00Z",
  "end_time": "2025-09-15T12:00:00Z",
  "max_capacity": 100
}

### Register attendee 
POST /events/1/register
Content-Type: application/json

{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}

### Get Attendee
GET /events/1/attendees



