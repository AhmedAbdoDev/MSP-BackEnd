# 🚀 Session 04 — CRUD Operations & 4-Layer API Architecture

### 📊 [Session Slides](https://docs.google.com/presentation/d/1H_HlUrdHSz0-RNtEyMJV3or-PZcNcsaS) · 🛠️ [Prerequisites & Starter](./Prerequisites/) · 📖 [Extra Resources](https://docs.google.com/document/d/1WOa-w3q_AAXdiorjTNh2-FGL_OcpsvAX) · 💻 [Practical Task](./Task/README.md) · 📚 [Level 1 Home](../README.md)

> *"Route decides WHERE $\rightarrow$ Controller handles HTTP $\rightarrow$ Service decides WHAT $\rightarrow$ Model handles DATA."*

Welcome to **Session 04** of the **MSP Backend Bootcamp**. In this session, we transition from a single-file Express server into a clean, scalable **4-Layer Backend Architecture**—implementing complete **CRUD operations**, enforcing a **Standardized JSON Response Contract**, separating concerns across **Routes, Controllers, Services, and Models**, and verifying endpoints in **Postman**.

## 📖 Table of Contents

- [🎯 Session Overview & Recap](#-session-overview--recap)
  - [Learning Objectives](#learning-objectives)
  - [Last Session Member Presentation](#last-session-member-presentation)
- [Part 1 — Complete CRUD Operations](#part-1--complete-crud-operations)
  - [1. Managing Resources with HTTP Methods](#1-managing-resources-with-http-methods)
  - [2. Five Standard CRUD Endpoints](#2-five-standard-crud-endpoints)
  - [3. Tracing Each CRUD Operation](#3-tracing-each-crud-operation)
    - [CREATE (`POST /api/books`)](#create-post-apibooks)
    - [READ (`GET /api/books` & `GET /api/books/:id`)](#read-get-apibooks--get-apibooksid)
    - [UPDATE (`PATCH` / `PUT /api/books/:id`) & DELETE (`DELETE /api/books/:id`)](#update-patch--put-apibooksid--delete-delete-apibooksid)
- [Part 2 — Standardized Response Contract](#part-2--standardized-response-contract)
  - [4. One Predictable JSON Envelope](#4-one-predictable-json-envelope)
  - [5. Choosing Accurate HTTP Status Codes](#5-choosing-accurate-http-status-codes)
  - [6. Centralized Error Path (`next(err)`)](#6-centralized-error-path-nexterr)
- [Part 3 — 4-Layer Backend Architecture](#part-3--4-layer-backend-architecture)
  - [7. From Single-File Server to Layered Folders](#7-from-single-file-server-to-layered-folders)
  - [8. Why Split Code Into Layers?](#8-why-split-code-into-layers)
  - [9. Project Directory Structure](#9-project-directory-structure)
  - [10. Responsibilities & One-Way Dependency Flow](#10-responsibilities--one-way-dependency-flow)
    - [Layer 1: Routes (`*.route.js`)](#layer-1-routes-routejs)
    - [Layer 2: Controllers (`*.controller.js`)](#layer-2-controllers-controllerjs)
    - [Layer 3: Services (`*.service.js`)](#layer-3-services-servicejs)
    - [Layer 4: Models (`*.model.js`)](#layer-4-models-modeljs)
    - [Layer Boundaries & Anti-Patterns](#layer-boundaries--anti-patterns)
  - [🧠 Quick Quiz 01: Which Layer Owns This?](#-quick-quiz-01-which-layer-owns-this)
  - [🧠 Quick Quiz 02: Spot the Responsibility Leak](#-quick-quiz-02-spot-the-responsibility-leak)
- [Part 4 — Building & Testing the Structured Library API](#part-4--building--testing-the-structured-library-api)
  - [11. Walkthrough: Implementing the Users Resource](#11-walkthrough-implementing-the-users-resource)
  - [12. Tracing a Request End-to-End](#12-tracing-a-request-end-to-end)
  - [13. Verifying the API Contract in Postman](#13-verifying-the-api-contract-in-postman)
- [🛠️ Hands-On Lab: Implement One Endpoint (`GET /api/books/:id`)](#️-hands-on-lab-implement-one-endpoint-get-apibooksid)
  - [Starter Setup (`Prerequisites/`)](#starter-setup-prerequisites)
  - [Vertical Slice Implementation & Verification](#vertical-slice-implementation--verification)
- [📌 Session Recap, Practical Task & Next Session](#-session-recap-practical-task--next-session)
  - [Key Takeaways](#key-takeaways)
  - [🛠️ Practical Task (Tech): Build the Books CRUD API](#️-practical-task-tech-build-the-books-crud-api)
  - [🎤 Presentation Task (Non-Tech): Trace a Request Through the 4 Layers](#-presentation-task-non-tech-trace-a-request-through-the-4-layers)

## 🎯 Session Overview & Recap

### Learning Objectives

By the end of this session, you will be able to:

1. **Implement Complete CRUD Operations:** Create, read, update, and delete resources through clean RESTful Express endpoints.
2. **Enforce a Standardized Response Contract:** Return predictable success and error JSON payloads paired with accurate HTTP status codes.
3. **Apply 4-Layer Backend Architecture:** Separate HTTP handling, business logic, and data access across **Routes**, **Controllers**, **Services**, and **Models**.
4. **Build & Verify a Structured API:** Implement modular endpoints inside an instructor-provided starter skeleton and verify every contract in **Postman**.

### Last Session Member Presentation

At the start of Session 04, a member delivered a 5-minute live walkthrough analyzing three raw HTTP requests (`GET /api/events/12`, `GET /api/events?city=Cairo&date=2026-12-10`, and `POST /api/feedback`), classifying `req.params`, `req.query`, and `req.body`, and identifying `app.use(express.json())` as the required body-parsing middleware.

# Part 1 — Complete CRUD Operations

## 1. Managing Resources with HTTP Methods

Every resource-oriented API supports four core lifecycle actions (**CRUD**):

* **Create (`POST`):** Add a new record to the collection.
* **Read (`GET`):** Retrieve a collection of records or a single record by ID.
* **Update (`PATCH` / `PUT`):** Modify fields of an existing record.
* **Delete (`DELETE`):** Remove a record from the collection.

> 💡 **REST URL Rule:** Always use **plural nouns** for resource paths (`/api/books`, `/api/users`) and let the **HTTP method** express the action.

## 2. Five Standard CRUD Endpoints

| Operation | Method + Path | What the API Does | Success Status |
| :--- | :--- | :--- | :--- |
| **Create** | `POST /api/books` | Create a new book record | `201 Created` |
| **Read All** | `GET /api/books` | Return all books (with optional query filters) | `200 OK` |
| **Read One** | `GET /api/books/:id` | Return one book matching `:id` | `200 OK` |
| **Update** | `PATCH /api/books/:id` *(or `PUT`)* | Update an existing book record | `200 OK` |
| **Delete** | `DELETE /api/books/:id` | Remove an existing book record | `200 OK` |

## 3. Tracing Each CRUD Operation

### CREATE (`POST /api/books`)

1. **Route:** Matches `POST /api/books` and forwards to `controller.create`.
2. **Controller:** Reads incoming fields from `req.body` and delegates to the service.
3. **Service:** Validates/applies business rules and creates the new record.
4. **Model:** Stores the new item in the data source and returns it.
5. **Response:** Controller responds with `201 Created` and `{ success: true, message, data: book }`.

### READ (`GET /api/books` & `GET /api/books/:id`)

* **Collection (`GET /api/books`):** Returns all matching records (`200 OK`).
* **Single Item (`GET /api/books/:id`):** Converts `req.params.id` to a number, looks up the matching book, and returns `200 OK` with `data`—or `404 Not Found` if missing:

```javascript
app.get('/api/books/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({
      success: false,
      message: 'Book not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Book retrieved successfully',
    data: book,
  });
});
```

### UPDATE (`PATCH` / `PUT /api/books/:id`) & DELETE (`DELETE /api/books/:id`)

* **Update Flow:**
  1. Read target `:id` from `req.params.id` and submitted changes from `req.body`.
  2. Locate the matching record (return `404 Not Found` if it does not exist).
  3. Apply the updates and return `200 OK` with the updated object inside `data`.
* **Delete Flow:**
  1. Read target `:id` from `req.params.id`.
  2. Verify the record exists (return `404 Not Found` if missing).
  3. Remove it from the collection and return `200 OK` with `{ success: true, message }` (**no `data` field needed**).

> 💡 **Why `200 OK` instead of `204` for `DELETE`?** Returning `200 OK` allows the server to include our standard JSON response envelope (`{ success: true, message: "Book deleted" }`) instead of an empty body.

# Part 2 — Standardized Response Contract

## 4. One Predictable JSON Envelope

Frontends and automated tests rely on a consistent JSON structure across every endpoint:

**Success Response (with payload):**
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin"
  }
}
```

**Error Response (or Delete without payload):**
```json
{
  "success": false,
  "message": "Book not found"
}
```

* **`success` (`boolean`):** Always `true` or `false`.
* **`message` (`string`):** Clear human-readable summary of the outcome.
* **`data` (optional):** Included when returning a resource or array; omitted when there is no payload.

## 5. Choosing Accurate HTTP Status Codes

| Status Code | Name | When to Use |
| :--- | :--- | :--- |
| **`200`** | **OK** | Read (`GET`), Update (`PATCH`/`PUT`), or Delete (`DELETE`) succeeded. |
| **`201`** | **Created** | A new resource was successfully created (`POST`). |
| **`400`** | **Bad Request** | Missing required fields or invalid input data from the client. |
| **`404`** | **Not Found** | The requested resource ID or route path does not exist. |
| **`500`** | **Internal Server Error** | Unexpected server crash or unhandled exception. |

## 6. Centralized Error Path (`next(err)`)

Controllers wrap asynchronous or risky operations in `try / catch` and forward unexpected exceptions to Express's central error middleware via `next(err)`:

```javascript
// src/app.js — Always mount AFTER all routes
app.use((err, req, res, next) => {
  console.error(err);

  return res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
});
```

> 🔒 **Safe Error Responses:** Log the full error stack on the server for debugging, but never expose stack traces or internal implementation details to the client.

# Part 3 — 4-Layer Backend Architecture

## 7. From Single-File Server to Layered Folders

In Session 03, everything lived inside a single `server.js` file—Express configuration, URL matching, request parsing, business filtering, data arrays, and response formatting.

Refactoring into layers keeps the **exact same external API behavior** while organizing code by responsibility.

## 8. Why Split Code Into Layers?

1. **Easier Navigation:** You immediately know where routing, HTTP formatting, business logic, or data queries live.
2. **Code Reusability:** Business rules in services can be reused across multiple controllers or background jobs without duplicating code.
3. **Easier Testing & Maintenance:** Decoupling business logic from Express `req`/`res` objects lets you swap data sources (e.g., from in-memory arrays to MongoDB in Session 05) without rewriting controllers or routes.

## 9. Project Directory Structure

```text
project/
├── src/
│   ├── app.js                 # Express app setup, middleware, route mounting & error handler
│   ├── server.js              # Entry point that binds the server to a network port
│   ├── routes/
│   │   ├── book.route.js      # Maps /api/books endpoints to book controller handlers
│   │   └── user.route.js      # Maps /api/users endpoints to user controller handlers
│   ├── controllers/
│   │   ├── book.controller.js # Reads req, calls bookService, sends HTTP JSON response
│   │   └── user.controller.js # Reads req, calls userService, sends HTTP JSON response
│   ├── services/
│   │   ├── book.service.js    # Business logic & filtering rules for books
│   │   └── user.service.js    # Business logic for library users
│   └── models/
│       ├── book.model.js      # Owns the in-memory books data source
│       └── user.model.js      # Owns the in-memory users data source
├── package.json
└── package-lock.json
```

> 💡 **Note:** We use plain folders and standard CommonJS modules (`require` / `module.exports`)—no heavy framework or dependency-injection containers.

## 10. Responsibilities & One-Way Dependency Flow

```text
Routes ──▶ Controllers ──▶ Services ──▶ Models
```

Dependencies flow strictly **one way** (outer to inner). A model never imports a controller, and a service never touches Express `req` or `res`.

### Layer 1: Routes (`*.route.js`)

* **Job:** Map HTTP method + URL path to a controller function (`router.get('/:id', controller.getOne)`).
* **Never:** Search arrays, validate business rules, or send JSON responses directly.

### Layer 2: Controllers (`*.controller.js`)

* **Job:** Act as the HTTP boundary—extract `req.params`, `req.query`, and `req.body`, call the appropriate service function, choose the HTTP status code, format the JSON response, and pass errors to `next(err)`.
* **Never:** Access the data array directly or embed complex business rules.

### Layer 3: Services (`*.service.js`)

* **Job:** Execute business rules, data transformations, ID conversions, filtering, and multi-step workflows using plain JavaScript values.
* **Never:** Import Express or call `res.status()` / `res.json()`.

### Layer 4: Models (`*.model.js`)

* **Job:** Own the data source (in-memory arrays today; MongoDB/Mongoose collections in Session 05) and expose clean data operations.
* **Never:** Read `req.params` or format HTTP responses.

### Layer Boundaries & Anti-Patterns

| Layer | Good Responsibility | Do NOT Put This Here |
| :--- | :--- | :--- |
| **Routes** | Map HTTP method + path to controller | Array searches, validation, or business rules |
| **Controllers** | Read `req`, call service, send `res` | Direct array manipulation or complex logic |
| **Services** | Apply business rules & coordinate logic | Express `req`/`res` or HTTP status codes |
| **Models** | Own & read/write the data source | URL matching or JSON response envelopes |

> ⚠️ **Litmus Test:** If a service needs `res.status()`, or a model reads `req.params`, your responsibility boundary is leaking!

### 🧠 Quick Quiz 01: Which Layer Owns This?

1. **Match `PATCH /api/books/:id` to a handler function:** **Routes** (URL/method routing map).
2. **Read `req.params.id` and send `404` or `200` JSON:** **Controller** (HTTP boundary).
3. **Check whether a book is available to borrow:** **Service** (domain business rule).
4. **Query the `books` data store by ID:** **Model** (data access ownership).

### 🧠 Quick Quiz 02: Spot the Responsibility Leak

```javascript
// book.service.js — BUGGY
exports.getById = async (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }
  return book;
};
```

* **What is wrong?** The service layer is coupled to Express (`req.params.id` and `res.status(404).json(...)`).
* **Fix:** Keep `req`/`res` inside `book.controller.js`, accept a plain `id` argument in `book.service.js`, and delegate raw data lookup to `book.model.js`.

# Part 4 — Building & Testing the Structured Library API

## 11. Walkthrough: Implementing the Users Resource

During the live walkthrough, we wire the **Users** resource (`GET /api/users` and `GET /api/users/:id`) across all four layers using the starter structure in [`Prerequisites/`](./Prerequisites/):

1. **`src/models/user.model.js`:** Exports the in-memory `users` array.
2. **`src/services/user.service.js`:** Implements `getAll()` and `getById(id)` using plain JavaScript values.
3. **`src/controllers/user.controller.js`:** Calls `userService`, formats `{ success, message, data }`, returns `404` when not found, and forwards unexpected errors to `next(err)`.
4. **`src/routes/user.route.js`:** Connects `GET /` and `GET /:id` to `userController`.
5. **`src/app.js`:** Mounts `app.use('/api/users', userRoute)` after `app.use(express.json())`.

## 12. Tracing a Request End-to-End

When a client sends `GET /api/users/2`:

```text
1. Client       ──▶ GET /api/users/2
2. app.js       ──▶ Matches prefix '/api/users' -> forwards to user.route.js
3. user.route   ──▶ Matches 'GET /:id' -> calls userController.getById(req, res, next)
4. Controller   ──▶ Extracts req.params.id ('2') -> calls userService.getById('2')
5. Service      ──▶ Converts '2' to Number(2) -> looks up user in user.model.js
6. Controller   ──▶ Receives user object -> responds 200 OK with { success: true, message, data }
```

## 13. Verifying the API Contract in Postman

| Method | Endpoint | Expected Behavior | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Health check returning `{ success: true, message: "ok" }` | `200` |
| `GET` | `/api/users` | List of library users inside `data` | `200` |
| `GET` | `/api/users/1` | Single user object, or `404` if ID does not exist | `200` / `404` |
| `GET` | `/api/books` | List of books inside `data` | `200` |
| `GET` | `/api/books/1` | Single book object, or `404` if ID does not exist | `200` / `404` |
| `POST` | `/api/books` | Created book inside `data` (or `400` if required fields missing) | `201` / `400` |
| `PATCH` / `PUT` | `/api/books/1` | Updated book inside `data` (or `404` if missing) | `200` / `404` |
| `DELETE` | `/api/books/1` | `{ success: true, message }` with `data` omitted (or `404` if missing) | `200` / `404` |

# 🛠️ Hands-On Lab: Implement One Endpoint (`GET /api/books/:id`)

During the hands-on exercise, we implemented a single vertical slice (`GET /api/books/:id`) from route to model inside [`Prerequisites/`](./Prerequisites/).

### Starter Setup (`Prerequisites/`)

```bash
cd Session-4-Structure
npm install
npm start
```

### Vertical Slice Implementation & Verification

1. **`src/services/book.service.js`:**
   ```javascript
   const { books } = require("../models/book.model");

   exports.findById = (id) => {
     const bookId = Number(id);
     return books.find((book) => book.id === bookId);
   };
   ```
2. **`src/controllers/book.controller.js`:**
   ```javascript
   const service = require("../services/book.service");

   exports.getOne = (req, res, next) => {
     try {
       const book = service.findById(req.params.id);
       if (!book) {
         return res.status(404).json({
           success: false,
           message: "Book not found.",
         });
       }
       return res.status(200).json({
         success: true,
         message: "Book retrieved successfully.",
         data: book,
       });
     } catch (err) {
       next(err);
     }
   };
   ```
3. **`src/routes/book.route.js` & `src/app.js`:** Wire `router.get("/:id", controller.getOne)` and mount `app.use("/api/books", bookRoutes)`.
4. **Verify in Postman:**
   * `GET http://localhost:3000/api/books/2` $\rightarrow$ `200 OK` with book #2 in `data`.
   * `GET http://localhost:3000/api/books/999` $\rightarrow$ `404 Not Found` with `{ "success": false, "message": "Book not found." }`.

# 📌 Session Recap, Practical Task & Next Session

### Key Takeaways

* ✅ **Complete CRUD:** `POST` (`201`), `GET` (`200`), `PATCH`/`PUT` (`200`), and `DELETE` (`200`) cover full resource management.
* ✅ **Standard Response Contract:** Always return `{ success, message, data? }` paired with accurate HTTP status codes.
* ✅ **4-Layer Architecture:** **Routes** map URLs, **Controllers** handle HTTP, **Services** apply business logic, and **Models** own data access.
* ✅ **One-Way Flow:** Keep dependencies flowing strictly from `Routes -> Controllers -> Services -> Models`.

### 🛠️ Practical Task (Tech): Build the Books CRUD API

Complete the remaining CRUD endpoints (`POST /api/books`, `GET /api/books`, `PUT /api/books/:id`, and `DELETE /api/books/:id`) inside the [`Task/`](./Task/) starter project.

* **Task Folder:** [`./Task/`](./Task/)
* **Full Instructions & Submission Steps:** See [`./Task/README.md`](./Task/README.md).

### 🎤 Presentation Task (Non-Tech): Trace a Request Through the 4 Layers

At the beginning of **Session 05**, one member will deliver a **5-minute live walkthrough** (no coding required) tracing **`GET /api/books/42`** from incoming request to HTTP response:

1. **Route:** How does `GET /api/books/42` match `/api/books/:id` and reach the controller?
2. **Controller:** Where is `42` extracted (`req.params.id`), and why does the controller delegate to a service?
3. **Service:** What logic happens in the service layer, and how does it handle a valid vs. missing ID?
4. **Model & Response:** How does the model retrieve the record, and what JSON envelope + status code is returned for `200 OK` vs. `404 Not Found`?

> 🔜 **Next Session:** *MongoDB & Mongoose* — Replacing in-memory JavaScript arrays with persistent database collections, schemas, and validation.
