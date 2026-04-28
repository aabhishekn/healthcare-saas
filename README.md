# ClinicaOps Healthcare SaaS

A React + TypeScript B2B healthcare SaaS UI assignment covering authentication, analytics, patient management, state management, and service-worker notifications.

## Features

- Firebase Email/Password login with validation, error states, and session handling
- Dashboard page with operational metrics and care worklist
- Analytics page with weekly care delivery trends and program health indicators
- Patient details module with searchable patient data
- Grid and list patient views with a segmented view toggle
- Service worker registration with a working local notification use case
- Context + reducer state management across auth, navigation, filters, view mode, selected patient, and notification status
- Responsive layouts for desktop, tablet, and mobile

## Tech Stack

- React
- TypeScript
- Vite
- Firebase Authentication
- Context API
- Service Worker
- Lucide React icons

## Setup

Install dependencies:

```bash
npm install
```

Create `.env` from `.env.example` and add your Firebase web app config:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

Enable Email/Password sign-in in Firebase Authentication and create a test user.

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Notes

The notification button in the app requests browser notification permission and sends a care alert through the registered service worker. Browser notification behavior can vary by browser and local permission settings.
