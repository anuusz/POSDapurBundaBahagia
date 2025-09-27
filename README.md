# POS System for Dapur Bunda Bahagia (Vue.js + Express.js + PostgreSQL)

## Overview
A Point of Sale (POS) web application for a Dapur Bunda Bahagia, built with:
- **Frontend:** Vue.js + Vuetify
- **Backend:** Express.js (Node.js)
- **Database:** PostgreSQL

This system supports menu management, transaction history, authentication, and file upload for menu images. It is designed for a single admin user.

---

## Features

### 1. Authentication
- **Login system**: Only accessible with username `admin` and password `admin`.
- **Route guard**: All pages except `/login` require authentication. Unauthenticated users are always redirected to the login page.

### 2. Menu Management
- **CRUD menu**: Add, edit, delete menu items (food/drinks) from the admin interface.
- **Menu categories**: Main Course, Appetizer, Drink.
- **Image upload**: Upload and display menu images (stored in backend/uploads).
- **Availability toggle**: Each menu item can be toggled available/unavailable. Unavailable items are hidden from the Home page.

### 3. Transaction History
- **Print bills**: When the print bills button is clicked, the transaction is saved to the database.
- **History page**: View all transaction history records.

### 4. UI/UX
- **Modern dashboard**: Built with Vuetify for a clean, responsive interface.
- **Sidebar navigation**: Quick access to Home, Menu, History, About, etc.

---

## Folder Structure

### `/frontend`
- Vue.js project (Vuetify UI)
- Key files:
  - `src/views/Login.vue`: Login page
  - `src/views/Home.vue`: Home page (menu display, only available items shown)
  - `src/views/Menu.vue`: Menu management (CRUD, toggle availability, upload images)
  - `src/views/History.vue`: Transaction history
  - `src/router/index.js`: Vue Router with authentication guard
  - `src/store/index.js`: Vuex store for authentication state
  - `public/`: Static assets (images, favicon, etc.)

### `/backend`
- Express.js REST API
- Key files:
  - `index.js`: Main server file, defines all API endpoints
  - `db.js`: Database connection (PostgreSQL)
  - `history.js`: Transaction history logic
  - `upload.js`: Handles file uploads (menu images)
  - `create_menu_table.sql`: SQL for creating the menu table (with `available` boolean)
  - `uploads/`: Uploaded menu images

---

## API Endpoints (Backend)
- `GET /menu`: Get all menu items, grouped by category
- `POST /menu`: Add a new menu item
- `PATCH /menu/:id`: Edit a menu item
- `DELETE /menu/:id`: Delete a menu item
- `PATCH /menu/:id/availability`: Toggle menu item availability
- `POST /upload`: Upload menu image
- `GET /history`: Get all transaction history
- `POST /history`: Add a new transaction history record

---

## How to Run

### Backend
1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Configure PostgreSQL connection in `db.js` if needed.
3. Run the server:
   ```bash
   nodemon index.js
   ```

### Frontend
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run the development server:
   ```bash
   npm run serve
   ```
3. Open the app in your browser (usually at `http://localhost:8080`)

---

## Usage
- **Login**: Use username `admin` and password `admin`.
- **Menu**: Add/edit/delete menu items, upload images, toggle availability.
- **Home**: Only available menu items are shown to users.
- **History**: View all transactions after printing bills.

---

## Notes
- This project is for demonstration/educational purposes and uses a hardcoded admin login.
- For production, implement secure authentication and validation.
