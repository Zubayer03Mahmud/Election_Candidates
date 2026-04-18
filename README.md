# Election Candidate Management

This project is a simple election candidate management system with a React + Vite frontend and an Express + MySQL backend.

## Project Overview

- **Frontend:** React with Vite, using Axios to fetch candidate data from the backend.
- **Backend:** Express server with MySQL database integration, providing CRUD operations for candidates.
- **Database:** MySQL table `candidates` with fields `id`, `name`, `party`, and `age`.

## Repository Structure

- `backend/` - Express API server and MySQL connection.
- `frontend/` - React app built with Vite.

## Backend Details

The backend exposes candidate APIs on `http://localhost:3000`.

### Database Schema

```sql
CREATE TABLE candidates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  party VARCHAR(255) NOT NULL,
  age INT NOT NULL
);
```

Example rows:

```sql
SELECT * FROM candidates;
+----+-----------------+-----------------+------+
| id | name            | party           | age  |
+----+-----------------+-----------------+------+
|  1 | Tarek Zia       | BNP             |   54 |
|  2 | Nahid Islam     | NCP             |   33 |
|  3 | Shafikur Rahman | Jammat-e-Islami |   58 |
```

### API Endpoints

- `GET /candidates` - List all candidates
- `POST /candidates` - Create a new candidate
- `PUT /candidates/:id` - Update a candidate by ID
- `DELETE /candidates/:id` - Delete a candidate by ID

### Backend Setup

```bash
cd backend
npm install
npm start
```

The server listens on:

```text
http://localhost:3000
```

## Frontend Details

The React app fetches candidate data from the backend and renders it in a table.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The development server runs on Vite and displays the candidate list page.

## Notes

- The frontend uses Axios configured with `http://localhost:3000` as the backend base URL.
- If your MySQL database is running on a different host, update the connection settings in `backend/db.js`.
- The backend currently uses `express.json()` and `cors()` for API requests.

## Helpful Commands

- Start backend: `cd backend && npm start`
- Start frontend: `cd frontend && npm run dev`
- Build frontend: `cd frontend && npm run build`

## Future Improvements

- Add frontend forms for creating, updating, and deleting candidates.
- Add validation and error feedback in the UI.
- Add authentication for protected CRUD operations.
