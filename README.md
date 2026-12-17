# MERN Expense Tracker

A full-stack Expense Tracker web application built with **MongoDB Atlas, Express.js, React (Vite), and Node.js**. Developed as a technical assignment for **Frigga Cloud Labs** using the **Code0 (CodeZero)** VS Code extension.

## Features
- **Full CRUD Functionality:** Create, read, update, and delete expenses persisted in MongoDB Atlas.
- **Dynamic Filtering & Live Total:** Filter expenses by category (`Food`, `Travel`, `Bills`, `Shopping`, `Other`) with an instant total calculation.
- **Schema & API Validation:** Mongoose validation for required trimmed titles (max 100 chars), positive amounts (`min: 0.01`), and valid category enums.
- **Centralized Error Handling:** Clean JSON responses for `ValidationError` (`400`), `CastError` (`400 Invalid ID format`), and unexpected server errors (`500`).
- **Responsive UI:** Clean card-based layout built with React and Flexbox CSS that adapts across screen sizes.

## Tech Stack
- **Frontend:** React, Vite, CSS3
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB Atlas, Mongoose
- **Tools:** VS Code, Frigga Code0 (CodeZero), Git & GitHub, Nodemon

## Project Structure
```text
expense-tracker/
├── client/                  # React (Vite) frontend
│   ├── screenshots/         # App screenshots
│   │   ├── dashboard.png
│   │   ├── filter.png
│   │   └── edit.png
│   └── src/
│       ├── App.jsx
│       └── App.css
├── server/                  # Express + Mongoose backend (MVC)
│   ├── controllers/
│   │   └── expenseController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env                 # Ignored by Git
│   └── server.js
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/expenses` | Get all expenses (sorted newest first) |
| `POST` | `/api/expenses` | Create a new expense |
| `PUT` | `/api/expenses/:id` | Update an existing expense by ID |
| `DELETE` | `/api/expenses/:id` | Delete an expense by ID |

## Setup & Run Locally

### 1. Backend (`server/`)
```bash
cd server
npm install
```
Create a `.env` file inside `server/`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```
Start the backend server:
```bash
npm run dev
```

### 2. Frontend (`client/`)
Open a new terminal from the project root:
```bash
cd client
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser.

## Screenshots

### Dashboard
![Dashboard](client/screenshots/dashboard.png)

### Category Filter
![Category Filter](client/screenshots/filter.png)

### Edit Mode
![Edit Expense](client/screenshots/edit.png)

## Code0 AI Development Experience

| # | Task / Prompt Asked | What I Verified Myself | Outcome |
| :--- | :--- | :--- | :--- |
| 1 | Explained `POST /api/expenses` flow across route, controller, and model | Added expenses in the UI and confirmed persistence in MongoDB Atlas after refresh | Verified MVC request flow end-to-end |
| 2 | Reviewed `Expense.js` validation rules for empty title, negative amount, and invalid category | Tested invalid inputs via the form and confirmed backend blocks bad values | Verified `400` validation protection |
| 3 | Checked `errorHandler.js` response for an invalid MongoDB ID (`/api/expenses/123`) | Requested `http://localhost:5000/api/expenses/123` to verify `CastError` handling | Confirmed `400 Invalid ID format` JSON response |
| 4 | Explained React state updates in `App.jsx` after `POST`/`PUT`/`DELETE` | Added, edited, and deleted items and verified instant list and total updates without reloading | Understood immutable state updates (`map`/`filter`) |

## Author
- **Name:** Kakarla Sai Greeshma
- **GitHub:** https://github.com/saigreeshma474