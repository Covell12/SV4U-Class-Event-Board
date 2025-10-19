# Events Feed

A simple events feed where anyone can view events but only admin users can create, edit, and delete them.

## Features

- Public homepage with reverse-chronological list of events
- Event details: title, date/time, location, description, optional images
- Admin authentication (single admin user)
- Firebase Firestore for data storage
- Firebase Storage for images
- React frontend with Vite

## Setup Instructions

### 1. Install Dependencies
```bash
npm install

- Note: You must create a .env in the root file with:

(fill with firebase config)

VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id


Set Admin Login in Authentication Menu in Firebase