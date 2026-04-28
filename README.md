# ClinicaOps Healthcare SaaS

A React + TypeScript B2B healthcare SaaS UI assignment covering authentication, analytics, patient management, state management, and service-worker notifications.

## Features

- Firebase Email/Password login with validation, error states, session restore, and logout handling
- Dashboard page with operational metrics and care worklist
- Analytics page with weekly care delivery trends, cohort mix, and program health indicators
- Patient details module with searchable patient data, severity filters, risk filters, and sorting
- Grid and list patient views with a segmented view toggle
- CSV export for filtered patient cohorts
- Care workflow actions for completing patient next steps
- Clinical notes on selected patient records
- Service worker registration with a working contextual local notification use case
- Context + reducer state management across auth, navigation, filters, view mode, selected patient, workflow actions, notes, and notification status
- Responsive layouts for desktop, tablet, and mobile

## Product Highlights

- Priority worklist routes directly into the selected patient detail record
- Dynamic KPI cards are derived from live patient state instead of fixed display values
- Ops Pulse panel shows alert and open-task context across pages
- Patient cards include risk, task load, and adherence so reviewers can scan operational urgency
- Workflow changes are reflected immediately in dashboard and analytics metrics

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

Run the browser smoke test:

```bash
npm run test:e2e
```

## Notes

The notification button in the app requests browser notification permission and sends a care alert through the registered service worker. Browser notification behavior can vary by browser and local permission settings.

For deployment on Vercel or Netlify, add the same Firebase variables from `.env.example` to the hosting provider's environment variable settings before building.
