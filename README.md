# MERN Expense Tracker

## 1. Project Name and Description

**MERN Expense Tracker** is a full-stack web application built with **MongoDB Atlas, Express.js, React (Vite), and Node.js**. Developed as a technical assignment for **Frigga Cloud Labs** using the **Code0 (CodeZero)** VS Code extension (`frigga.code0`), this application solves the problem of tracking daily expenses manually across notes or spreadsheets by providing a clean, centralized dashboard for persistent expense management.

## 2. Features and Functionality

* **Full CRUD Functionality:** Create, read, update, and delete expenses persisted in MongoDB Atlas.
* **Dynamic Filtering & Live Total:** Filter expenses by category (`Food`, `Travel`, `Bills`, `Shopping`, `Other`) with an instant total calculation.
* **Schema & API Validation:** Mongoose validation for required trimmed titles (max 100 chars), positive amounts (`min: 0.01`), and valid category enums.
* **Centralized Error Handling:** Clean JSON responses for `ValidationError` (`400`), `CastError` (`400 Invalid ID format`), and unexpected server errors (`500`).
* **Responsive UI:** Clean card-based layout built with React and Flexbox CSS that adapts across screen sizes.

## 3. Technologies Used

* **Frontend:** React, Vite, CSS3
* **Backend:** Node.js, Express.js, CORS, dotenv, Nodemon
* **Database:** MongoDB Atlas, Mongoose
* **Tools:** VS Code, Frigga Code0 (CodeZero) via OpenRouter (`Auto (free)`), Git & GitHub

## 4. Application Architecture

The application follows a clean separation between the React frontend (`client/`) and the Express MVC backend (`server/`):

```text
expense-tracker/
├── client/                  # React (Vite) frontend
│   ├── screenshots/         # App & verification screenshots
│   │   ├── dashboard.png
│   │   ├── filter.png
│   │   ├── edit.png
│   │   ├── atlas-db.png
│   │   └── codezero.png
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

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/expenses` | Get all expenses (sorted newest first) |
| `POST` | `/api/expenses` | Create a new expense |
| `PUT` | `/api/expenses/:id` | Update an existing expense by ID |
| `DELETE` | `/api/expenses/:id` | Delete an expense by ID |

## 5. Setup and Installation Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/saigreeshma474/expense-tracker.git
   cd expense-tracker
   ```

2. Install backend dependencies (`server/`):
   ```bash
   cd server
   npm install
   ```

   Create a `.env` file inside `server/`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   ```

3. Install frontend dependencies (`client/`):
   ```bash
   cd ../client
   npm install
   ```

## 6. Instructions to Run the Application

Run both servers in separate terminals from the project root:

* **Terminal 1 (Backend):**
  ```bash
  cd server
  npm run dev
  ```

* **Terminal 2 (Frontend):**
  ```bash
  cd client
  npm run dev
  ```

Open `http://localhost:5173` in your browser.

## 7. Screenshots / Demonstration

### Dashboard
![Dashboard](client/screenshots/dashboard.png)

### Category Filter
![Category Filter](client/screenshots/filter.png)

### Edit Mode
![Edit Expense](client/screenshots/edit.png)

### MongoDB Atlas Collection
![MongoDB Atlas](client/screenshots/atlas-db.png)

### Code0 AI IDE in VS Code
![Code0 Usage](client/screenshots/CodeZero.png)

## 8. AI Development Experience (Code0)

During development, the **Code0 VS Code Extension** (`frigga.code0`) was installed and configured in VS Code with **OpenRouter (`Auto (free)`)**. It was used to index the local repository, understand the MVC architecture across `client/` and `server/`, trace API request workflows, review Mongoose validation and error-handling middleware, and analyze React state updates before independent manual verification.

## 9. Specific Tasks Using Code0

| # | Task / Prompt Asked | What I Verified Myself | Outcome |
| :--- | :--- | :--- | :--- |
| 1 | Explained `POST /api/expenses` flow across route, controller, and model | Added expenses in the UI and confirmed persistence in MongoDB Atlas after refresh | Verified MVC request flow end-to-end |
| 2 | Reviewed `Expense.js` validation rules for empty title, negative amount, and invalid category | Tested invalid inputs via the form and confirmed backend blocks bad values | Verified `400` validation protection |
| 3 | Checked `errorHandler.js` response for an invalid MongoDB ID (`/api/expenses/123`) | Requested `http://localhost:5000/api/expenses/123` to verify `CastError` handling | Confirmed `400 Invalid ID format` JSON response |
| 4 | Explained React state updates in `App.jsx` after `POST`/`PUT`/`DELETE` | Added, edited, and deleted items and verified instant list and total updates without reloading | Understood immutable state updates (`map`/`filter`) |
