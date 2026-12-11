# Express.js REST API Task: Books CRUD

## Overview

Complete the CRUD endpoints for the **Books** resource using the layered architecture covered in class (**Routes** $\rightarrow$ **Controllers** $\rightarrow$ **Services** $\rightarrow$ **Models**).

> **Note:** The `GET /api/books/:id` (`getOne`) flow we built during our hands-on session is already in the codebase—use it as your reference for structure, error handling, and response formatting.

## Project Structure

```
├── src/
│   ├── controllers/
│   │   ├── book.controller.js
│   │   └── user.controller.js
│   ├── models/
│   ├── routes/
│   │   ├── book.route.js
│   │   └── user.route.js
│   ├── services/
│   │   ├── book.service.js
│   │   └── user.service.js
│   ├── app.js
│   └── server.js
├── package.json
└── package-lock.json
```

## Getting Started

1. **Fork** the original repository to your own GitHub account (make sure your fork is **public**).

2. **Clone** your forked repository locally:

   ```
   git clone <your-fork-repo-url>
   cd <repo-folder>
   ```

3. Install dependencies:

   ```
   npm install
   ```

4. Start the server:

   ```
   npm run start
   ```

5. Verify it runs by sending `GET http://localhost:3000/api/health`.

## Your Tasks

Complete the `TODO` comments in the following files:

1. **`src/app.js`**: Import `book.route.js` and mount it on `/api/books`.

2. **`src/services/book.service.js`**: Implement `create`, `findAll`, `update`, and `delete` using the `books` array from `book.model.js`.

3. **`src/routes/book.route.js`**: Wire up `POST /`, `GET /`, `PUT /:id`, and `DELETE /:id` to their controller methods.

4. **`src/controllers/book.controller.js`**: Implement `createBook`, `getAll`, `updateBook`, and `deleteBook`. Wrap logic in `try / catch` and pass errors to `next(err)`.

## Testing

Use **Postman** or **EchoAPI** to test all endpoints below, verifying both valid requests and error cases (such as missing fields or non-existent book IDs).

## Endpoints & Expected Responses

All responses should follow the same JSON format as `getOne`:

```
{
  "success": true,
  "message": "Descriptive message here.",
  "data": {}
}
```

| Method | Endpoint | Description | Success | Error | 
| ----- | ----- | ----- | ----- | ----- | 
| `POST` | `/api/books` | Create a new book | `201` | `400` (missing required fields) | 
| `GET` | `/api/books` | Get all books | `200` | — | 
| `GET` | `/api/books/:id` | Get a book by ID *(hands-on reference)* | `200` | `404` (not found) | 
| `PUT` | `/api/books/:id` | Update a book by ID | `200` | `404` (not found) | 
| `DELETE` | `/api/books/:id` | Delete a book by ID | `200` | `404` (not found) | 

## Submission

Once you finish implementing and testing all endpoints:

1. Stage your changes:

   ```
   git add .
   ```

2. Commit your changes:

   ```
   git commit -m "Complete Books CRUD endpoints"
   ```

3. Push your commits to your **public** forked repository:

   ```
   git push origin main
   ```

4. Send the link to your forked GitHub repository to any member of the **committee's board**.