# Session 05 Task: Library API (MongoDB & Mongoose)

## Overview

Upgrade the **Library API** from Session 04 by connecting it to **MongoDB** (`library_db`) using **Mongoose**, and completing full CRUD + validation for both **`Books`** and **`Users`**.

> **Reference:** All routes in `src/routes/book.route.js`, the `GET /api/books/:id` (`getOne`) flow, and `src/middleware/error.middleware.js` (`validateId`, `notFound`, `errorHandler`) are already provided—use them as your reference.

## Project Structure

```text
├── src/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── book.controller.js
│   │   └── user.controller.js
│   ├── middleware/error.middleware.js   # validateId, notFound, errorHandler (given)
│   ├── models/
│   │   ├── book.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   ├── book.route.js
│   │   └── user.route.js
│   ├── services/
│   │   ├── book.service.js
│   │   └── user.service.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
└── package.json
```

## Getting Started

1. **Fork** the repository (public) and **clone** your fork:

   ```bash
   git clone <your-fork-repo-url>
   cd <repo-folder>/Level-1/Session-05/Task
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create `.env`** from `.env.example` and configure your local MongoDB or MongoDB Atlas `MONGO_URI` (`library_db`).

4. **Start the server:**

   ```bash
   npm start
   ```

5. Verify `GET http://localhost:3000/api/health` returns `200 OK`.

## Your Tasks

Complete all `TODO` items in the following files:

1. **`src/config/db.js` & `src/server.js`**: Implement `connectDB()` and connect to MongoDB before starting the server.
2. **`src/models/book.model.js` & `src/models/user.model.js`**: Define the Mongoose schemas using the rules below.
3. **`src/services/book.service.js` & `src/services/user.service.js`**: Implement the Mongoose CRUD queries (enforce validators on updates, and never leak `password` on user creation).
4. **`src/controllers/book.controller.js` & `src/controllers/user.controller.js`**: Implement the `async` controllers with `try/catch` and `next(err)`.
5. **`src/routes/user.route.js`**: Wire all user endpoints and apply `validateId` on `/:id` routes.

## Schema Requirements

### `Book` (`books` collection) — `{ timestamps: true }`

| Field | Type | Rules |
| :--- | :--- | :--- |
| `title` | `String` | **required**, trimmed, 2–100 chars |
| `author` | `String` | **required**, trimmed, 2–80 chars |
| `genre` | `String` | **required**, enum: `Fiction`, `Non-Fiction`, `Science`, `Technology`, `History`, `Biography` |
| `publishedYear` | `Number` | optional, `1000` to current year |
| `price` | `Number` | **required**, min `0` |
| `available` | `Boolean` | default `true` |
| `tags` | `[String]` | optional |

### `User` (`users` collection) — `{ timestamps: true }`

| Field | Type | Rules |
| :--- | :--- | :--- |
| `name` | `String` | **required**, trimmed, 2–50 chars |
| `email` | `String` | **required**, `unique`, `lowercase`, trimmed, valid email format |
| `password` | `String` | **required**, min 8 chars, `select: false` |
| `age` | `Number` | optional, `13`–`120` |
| `role` | `String` | enum: `member`, `librarian`, `admin` (default `member`) |
| `borrowedBooks` | `[ObjectId]` | optional, refs `'Book'` |

## Endpoints & Expected Responses

All JSON responses should follow the standard envelope:

```json
{
  "success": true,
  "message": "Descriptive message here.",
  "data": {}
}
```

| Resource | Endpoints | Success | Error |
| :--- | :--- | :--- | :--- |
| **Books** | `POST /api/books`, `GET /api/books`, `GET /api/books/:id`, `PUT /api/books/:id`, `DELETE /api/books/:id` | `200`, `201`, `204` | `400` (validation / invalid ID), `404` (not found), `500` |
| **Users** | `POST /api/users`, `GET /api/users`, `GET /api/users/:id`, `PATCH`/`PUT /api/users/:id`, `DELETE /api/users/:id` | `200`, `201`, `204` | `400` (validation / invalid ID), `404` (not found), `409` (duplicate email), `500` |

## Testing & Submission

1. Test all `/api/books` and `/api/users` endpoints in **Postman** (valid cases, validation errors `400`, invalid ID `400`, not found `404`, duplicate email `409`, and persistence after restart), and save screenshots.
2. Push your changes to your **public** forked GitHub repository (**do NOT push `.env` or `node_modules`**):

   ```bash
   git add .
   git commit -m "Complete Session 05 Library API"
   git push origin main
   ```

3. Send your GitHub repo link and Postman screenshots to any member of the **committee's board**.
