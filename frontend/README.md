# Lost & Found Campus Web App

A modern React (Vite) web app for campus lost and found management.

## Features

- TailwindCSS v3 for styling
- Context API for global state (auth, items, notifications)
- Routing with react-router-dom
- Pages: Home, Lost Items, Found Items, Post Lost, Post Found, Notifications, Profile, Admin Dashboard
- Components: Navbar, ItemCard, ItemModal, ItemForm, Toast
- User roles: guest, user, admin (mocked)
- Mock data for items and notifications

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the dev server:**
   ```sh
   npm run dev
   ```
3. **Open in browser:**
   Visit [http://localhost:5173](http://localhost:5173)

## Folder Structure

- `components/` - Reusable UI components
- `contexts/` - Context providers for global state
- `pages/` - Route pages
- `layouts/` - Layout components
- `utils/` - Utility files and mock data

## Notes

- No backend/API calls yet. All data is mocked.
- Clean, modern, responsive UI.
- Replace placeholder images and logic as needed.
