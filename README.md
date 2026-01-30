# Hospital Appointment Booking System

This repository demonstrates a Single Page Application (SPA) for booking hospital appointments. It is built with React (Vite), Bootstrap, and Material UI to show modern SPA architecture and a responsive, accessible UI.

## Features ✅

- Client-side routing with React Router (Home, Doctors, Doctor Details, Booking, Dashboard)
- Mock data (static JSON) for doctors and availability
- Booking flow with form validation and localStorage persistence
- Responsive layout using Bootstrap and Material UI components
- Modular component architecture and context-based state management

## Getting started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Project structure

- `src/context` — global app state and actions
- `src/data` — static JSON with sample doctors and schedules
- `src/components` — reusable UI components
- `src/pages` — top-level routes/pages

## 📸 Screenshots

### Home Page
![Home](screenshots/home.png)

### Doctor Listing
![Doctors](screenshots/Dashboard.png)

### Booking Page
![Booking](screenshots/Booking.png)

## Notes

This is a front-end demo that uses mock data and localStorage. It is intended as a starting point for adding backend APIs, authentication, and more advanced features.
