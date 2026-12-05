# 🚀 Session 03 — HTTP Foundations, Express.js & REST APIs

### 📊 [Session Slides](https://docs.google.com/presentation/d/1BN5UCpANk9kK9MfhzSfB2Q6WOgmojyhX) ·  🛠️ [Prerequisites & Setup](./Prerequisites/README.md) · 📖 [Extra Resources](https://docs.google.com/document/d/1pOjj3228SmZwX1jdyk67SIHWVChnueij) · 📚 [Level 1 Home](../README.md)

> *"An API is a contract: the client states clearly what it needs, and the server responds with a predictable status and representation."*

Welcome to **Session 03** of the **MSP Backend Bootcamp**. In this session, we transition from Node.js core internals to building real web APIs—covering the **HTTP Contract**, **Express.js routing and middleware**, **RESTful API design**, and testing endpoints using **Postman**.

## 📖 Table of Contents

- [🎯 Session Overview & Recap](#-session-overview--recap)
  - [Learning Objectives](#learning-objectives)
  - [Last Session Member Presentation](#last-session-member-presentation)
- [Part 1 — The HTTP Contract](#part-1--the-http-contract)
  - [1. Every API Call Is a Two-Way Exchange](#1-every-api-call-is-a-two-way-exchange)
  - [2. From Client to Server: One Request Lifecycle](#2-from-client-to-server-one-request-lifecycle)
  - [3. Anatomy of an HTTP Request](#3-anatomy-of-an-http-request)
  - [4. Anatomy of an HTTP Response](#4-anatomy-of-an-http-response)
  - [5. HTTP Methods: Expressing Intent](#5-http-methods-expressing-intent)
  - [6. HTTP Status Codes: Reading the Outcome](#6-http-status-codes-reading-the-outcome)
    - [Essential Status Codes You Will Use Every Day](#essential-status-codes-you-will-use-every-day)
    - [🧠 Quick Quiz 01: Pick the Method and Status](#-quick-quiz-01-pick-the-method-and-status)
- [Part 2 — Express.js: Routing & Request Data](#part-2--expressjs-routing--request-data)
  - [7. What Is Express.js?](#7-what-is-expressjs)
  - [8. Building Your First Express Server](#8-building-your-first-express-server)
  - [9. What Happens When a Request Reaches Express?](#9-what-happens-when-a-request-reaches-express)
  - [10. Reading Request Data: Params, Query & Body](#10-reading-request-data-params-query--body)
    - [Route Parameters (`req.params`)](#route-parameters-reqparams)
    - [Query Parameters (`req.query`)](#query-parameters-reqquery)
    - [Request Body (`req.body`)](#request-body-reqbody)
    - [Summary Comparison: Params vs. Query vs. Body](#summary-comparison-params-vs-query-vs-body)
  - [🧠 Quick Quiz 02: Read the Request](#-quick-quiz-02-read-the-request)
- [Part 3 — Middleware & Error Handling](#part-3--middleware--error-handling)
  - [11. Middleware: The Request Pipeline](#11-middleware-the-request-pipeline)
  - [12. Writing Custom Middleware & Order Rules](#12-writing-custom-middleware--order-rules)
  - [13. Centralized Error Handling](#13-centralized-error-handling)
- [Part 4 — REST API Design](#part-4--rest-api-design)
  - [14. REST: Resource-Oriented API Design](#14-rest-resource-oriented-api-design)
  - [15. REST URL Patterns: Collection, Item & Filters](#15-rest-url-patterns-collection-item--filters)
  - [16. Milestone 1: A REST API Without Persistence](#16-milestone-1-a-rest-api-without-persistence)
- [Part 5 — Testing APIs with Postman](#part-5--testing-apis-with-postman)
  - [17. Postman: Your API Workbench](#17-postman-your-api-workbench)
  - [18. Organizing Collections & Environments](#18-organizing-collections--environments)
  - [🧠 Quick Quiz 03: Diagnose the Failed Request](#-quick-quiz-03-diagnose-the-failed-request)
- [🛠️ Hands-On Lab: Build a Mini Events API](#️-hands-on-lab-build-a-mini-events-api)
  - [Starter Setup & Code](#starter-setup--code)
  - [Routes to Implement & Reference Solution](#routes-to-implement--reference-solution)
- [📌 Session Recap, Practical Task & Next Session](#-session-recap-practical-task--next-session)
  - [Key Takeaways](#key-takeaways)
  - [🛠️ Practical Task (Tech): Build a Books REST API](#️-practical-task-tech-build-a-books-rest-api)
    - [Setup Commands](#setup-commands)
    - [Starter File Guidelines](#starter-file-guidelines)
    - [Requirements Checklist](#requirements-checklist)
  - [🎤 Presentation Task (Non-Tech): Trace Three HTTP Requests](#-presentation-task-non-tech-trace-three-http-requests)

## 🎯 Session Overview & Recap

### Learning Objectives

By the end of this session, you will be able to:

1. **Understand the HTTP Foundation:** Read HTTP requests and responses, choose appropriate HTTP methods, and return accurate status codes.
2. **Build Express Servers & Routes:** Initialize an Express.js application, define route handlers, and extract data from `req.params`, `req.query`, and `req.body`.
3. **Apply Middleware & REST Principles:** Understand the Express request pipeline, write custom middleware, handle errors centrally, and design resource-oriented URLs.
4. **Test with Postman:** Send structured HTTP requests, inspect response status/headers/bodies, and organize API collections.

### Last Session Member Presentation

At the beginning of Session 03, a member delivered a 5-minute live presentation tracing the **Evolution of Asynchronous JavaScript**:

* **Stage 1 — Callbacks:** Solving blocking I/O, and the pain of deep nesting (*Callback Hell*).
* **Stage 2 — Promises:** Flattening pyramids with `.then()` chaining and centralizing errors with `.catch()`.
* **Stage 3 — `async / await`:** Writing non-blocking asynchronous code that reads like top-to-bottom synchronous code.

# Part 1 — The HTTP Contract

## 1. Every API Call Is a Two-Way Exchange

HTTP operates as a strict request-response contract between two parties:

* **The Client** (Browser, Mobile App, Postman) states what it needs using an **HTTP Method** and a **URL**.
* **The Server** (Node.js / Express) processes the request and reports the outcome using an **HTTP Status Code** and a **Response Body**.

## 2. From Client to Server: One Request Lifecycle

1. **Client:** Builds an HTTP request (`Method`, `URL`, `Headers`, optional `Body`).
2. **DNS:** Resolves the domain name into the server's IP address.
3. **Network:** Establishes a secure connection (HTTPS / TLS).
4. **Server:** Node.js receives the raw incoming request on its listening port.
5. **Express:** Runs matching middleware and executes the target route handler.
6. **Response:** Returns the HTTP status code, headers, and data back to the client.

> 💡 **Important:** DNS finds the destination; HTTP defines the message format; Express handles the application-level logic once the request reaches your server.

## 3. Anatomy of an HTTP Request

```http
POST /api/books HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer <token>

{
  "title": "Dune",
  "author": "Frank Herbert"
}
```

* **Request Line:** Contains the HTTP Method (`POST`), Path (`/api/books`), and Protocol (`HTTP/1.1`).
* **Headers:** Key-value metadata providing extra context (`Content-Type`, `Authorization`, `Accept`).
* **Body:** Payload data sent to the server (commonly JSON). Used with `POST`, `PUT`, and `PATCH`. Simple `GET` requests typically do not have a body.

## 4. Anatomy of an HTTP Response

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/books/42

{
  "id": 42,
  "title": "Dune",
  "author": "Frank Herbert"
}
```

* **Status Line:** Protocol version (`HTTP/1.1`) + Status Code (`201`) + Reason Phrase (`Created`).
* **Headers:** Response metadata (`Content-Type`, `Cache-Control`, `Location`).
* **Body:** Returned resource representation (commonly JSON).

> ⚠️ **Golden Rule:** The server always declares the outcome via the **Status Code**. Clients should never have to parse the response body text just to guess whether a request succeeded or failed.

## 5. HTTP Methods: Expressing Intent

| Method | Action / Intent | Example Endpoint | Request Body? | Idempotent? |
| :--- | :--- | :--- | :--- | :--- |
| **`GET`** | Read / retrieve data (safe, no side effects) | `GET /api/books` | No | Yes |
| **`POST`** | Create a new resource | `POST /api/books` | Yes | No |
| **`PUT`** | Replace an entire existing resource | `PUT /api/books/42` | Yes | Yes |
| **`PATCH`** | Partially update specific fields | `PATCH /api/books/42` | Yes | Usually |
| **`DELETE`** | Remove a resource | `DELETE /api/books/42` | Optional | Yes |

> 💡 **What is Idempotency?** Repeating the exact same request multiple times produces the same final state on the server. `GET`, `PUT`, and `DELETE` are idempotent; `POST` is not (sending `POST /api/books` twice creates two books).

## 6. HTTP Status Codes: Reading the Outcome

Always read the **first digit** to understand the category:

* **`1xx` (Informational):** Request received, continuing process.
* **`2xx` (Success):** Request was successfully received, understood, and accepted.
* **`3xx` (Redirection):** Further action or another URL is needed.
* **`4xx` (Client Error):** The client sent invalid data, bad syntax, or lacks permission.
* **`5xx` (Server Error):** The server failed to fulfill an apparently valid request.

### Essential Status Codes You Will Use Every Day

| Code | Name | When to Use |
| :--- | :--- | :--- |
| **`200`** | **OK** | Standard success for `GET`, `PUT`, `PATCH`, or `DELETE` with response data. |
| **`201`** | **Created** | A new resource was successfully created via `POST`. |
| **`204`** | **No Content** | Action succeeded (e.g., `DELETE`), and no response body is returned. |
| **`400`** | **Bad Request** | Validation failed, malformed JSON, or invalid query/route parameters. |
| **`401`** | **Unauthorized** | Authentication token/credentials are missing or invalid. |
| **`403`** | **Forbidden** | Client is authenticated, but lacks permission for this action. |
| **`404`** | **Not Found** | The requested resource ID or route URL does not exist. |
| **`429`** | **Too Many Requests** | Client exceeded the API rate limit. |
| **`500`** | **Internal Server Error** | Unexpected crash or unhandled server exception. |

### 🧠 Quick Quiz 01: Pick the Method and Status

1. **Read all books:** `GET` + `200 OK`
2. **Add a new book:** `POST` + `201 Created` (or `200 OK` if echoing preview data without persisting)
3. **Try to read a book ID that doesn't exist:** `GET` + `404 Not Found`

# Part 2 — Express.js: Routing & Request Data

## 7. What Is Express.js?

While Node.js has a built-in `node:http` module, building APIs directly with it requires manually parsing URLs, checking HTTP methods, and stitching request chunks together.

**Express.js** is a minimal, lightweight web framework for Node.js that provides clean **routing** and a **middleware pipeline** out of the box.

```bash
mkdir my-api && cd my-api
npm init -y
npm install express
```

## 8. Building Your First Express Server

```javascript
// server.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
```

* `express()`: Creates the Express application instance.
* `app.get(path, handler)`: Registers a route handler for incoming `GET` requests matching `path`.
* `app.listen(port, callback)`: Binds the server to port `3000` and starts listening for connections.

## 9. What Happens When a Request Reaches Express?

1. **Request Arrives:** Express receives the HTTP method, URL, headers, and body.
2. **Middleware Runs:** Matching middleware functions execute sequentially—inspecting or modifying `req` and `res`.
3. **Route Matches:** Express searches top-to-bottom for the first route matching **both** the HTTP method and path.
4. **Handler Responds:** The matched handler sends a response (`res.json()`, `res.send()`, `res.status()`).

> ⚠️ **Never Leave a Request Hanging:** Every request path must either send a response (`res.json(...)`) or call `next()` to pass control onward—otherwise, the client will wait until timeout!

## 10. Reading Request Data: Params, Query & Body

### Route Parameters (`req.params`)

Used to identify a **specific resource** inside the URL path using `:paramName`:

```javascript
// Important: Place static routes BEFORE dynamic parameter routes!
app.get('/api/books/featured', (req, res) => {
  res.status(200).json(featuredBooks);
});

app.get('/api/books/:id', (req, res) => {
  const bookId = Number(req.params.id); // Always arrives as a string!
  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.status(200).json(book);
});
// Request: GET /api/books/42  ->  req.params.id === '42'
```

### Query Parameters (`req.query`)

Used after `?` as `key=value` pairs to **filter, sort, or paginate** a collection:

```javascript
app.get('/api/books', (req, res) => {
  const search = req.query.search;
  const page = Number(req.query.page || 1);

  res.status(200).json({ search, page, results: [] });
});
// Request: GET /api/books?search=dune&page=2  ->  req.query = { search: 'dune', page: '2' }
```

### Request Body (`req.body`)

Carries structured JSON payloads sent by the client. Requires `express.json()` middleware registered **before** your routes:

```javascript
app.use(express.json()); // Parses incoming JSON into req.body

app.post('/api/preview', (req, res) => {
  const { title, category } = req.body;
  res.status(200).json({ preview: { title, category } });
});
```

### Summary Comparison: Params vs. Query vs. Body

| Type | Express Access | Typical Purpose | Example Request | Extracted Value |
| :--- | :--- | :--- | :--- | :--- |
| **Params** | `req.params` | Identify a specific resource | `GET /api/books/42` | `req.params.id` $\rightarrow$ `'42'` |
| **Query** | `req.query` | Filter, sort, paginate lists | `GET /api/books?page=2` | `req.query.page` $\rightarrow$ `'2'` |
| **Body** | `req.body` | Send submitted payload data | `POST /api/feedback` + JSON | `{ message: 'Great', rating: 5 }` |

> **Quick Rule:** **Path** tells you *which* resource; **Query** tells you *how* to filter; **Body** carries the *submitted data*.

### 🧠 Quick Quiz 02: Read the Request

Given:
1. `GET /api/products/7/reviews?page=2&sort=recent`
2. `POST /api/feedback` with JSON `{ "message": "Great event", "rating": 5 }`

* **Route Param:** `7` (`req.params.id`)
* **Query Values:** `page = "2"`, `sort = "recent"` (`req.query`)
* **Feedback Data Location:** `req.body` (made available by `app.use(express.json())`)

# Part 3 — Middleware & Error Handling

## 11. Middleware: The Request Pipeline

```text
Incoming Request ──▶ [ Middleware 1 ] ──▶ [ Middleware 2 ] ──▶ [ Route Handler ] ──▶ Response
```

A middleware function has access to `(req, res, next)` and can:

* Inspect or log request details (`req.method`, `req.url`).
* Parse incoming bodies (`express.json()`).
* Attach context to `req` (e.g., authenticated user info).
* End the request-response cycle early (e.g., `401 Unauthorized`), or call `next()` to pass control to the next step.

## 12. Writing Custom Middleware & Order Rules

```javascript
const express = require('express');
const app = express();

// 1. Built-in JSON body parser MUST come before routes that read req.body
app.use(express.json());

// 2. Custom Request Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Hand off control to the next middleware/route
});

// 3. Route Handlers
app.get('/api/events', (req, res) => {
  res.status(200).json([]);
});

// 4. Error-Handling Middleware MUST be placed LAST (after all routes)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});
```

## 13. Centralized Error Handling

Express recognizes an error-handling middleware by its **4-parameter signature**: `(err, req, res, next)`.

```javascript
app.get('/api/fail', (req, res, next) => {
  // Pass any error directly to next(err) to skip normal routes
  next(new Error('Database unavailable'));
});

app.use((err, req, res, next) => {
  console.error(err); // Log full details internally on the server
  res.status(500).json({ message: 'Internal Server Error' }); // Send safe message to client
});
```

> 🔒 **Security Best Practice:** Never leak raw stack traces, database queries, or internal secrets in production error responses.

# Part 4 — REST API Design

## 14. REST: Resource-Oriented API Design

**REST (Representational State Transfer)** organizes APIs around **resources** (nouns) rather than actions (verbs):

* **Resources & Noun URLs:** Use plural nouns like `/api/books` or `/api/events/12` instead of verb-heavy URLs like `/getBooks` or `/deleteBook/12`.
* **HTTP Verbs Express Action:** Let `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` define what happens to the resource.
* **Standard Representations:** Exchange data consistently using JSON (`Content-Type: application/json`).
* **Statelessness:** Every HTTP request stands completely on its own and contains all information needed to process it.

## 15. REST URL Patterns: Collection, Item & Filters

| Pattern | Method | URL | Meaning | Expected Status |
| :--- | :--- | :--- | :--- | :--- |
| **Collection** | `GET` | `/api/events` | Return all available events | `200 OK` |
| **Single Item** | `GET` | `/api/events/12` | Return event with ID `12` | `200 OK` |
| **Filtered List** | `GET` | `/api/events?city=Cairo` | Return events filtered by city | `200 OK` |
| **Missing Item** | `GET` | `/api/events/999` | Event ID `999` does not exist | `404 Not Found` |

## 16. Milestone 1: A REST API Without Persistence

At this stage of the bootcamp, we intentionally build APIs using **in-memory JavaScript arrays** without a database (`MongoDB`/`Mongoose`), authentication, or multi-folder architectures.

* **Why?** To master the **HTTP contract**, **routing**, **request parsing**, **status codes**, and **Postman testing** before introducing database complexity in upcoming sessions.

# Part 5 — Testing APIs with Postman

## 17. Postman: Your API Workbench

Postman lets you act as an HTTP client to test and inspect every detail of your API without building a frontend:

1. **Select Method:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`.
2. **Enter URL:** e.g., `http://localhost:3000/api/events`.
3. **Configure Params / Headers / Body:** Add query parameters, set `Content-Type: application/json`, and write raw JSON payloads.
4. **Send & Inspect:** Check the **Status Code**, **Response Body**, **Headers**, and **Response Time**.

## 18. Organizing Collections & Environments

* **Collections:** Group all endpoints for a project together (e.g., *Events API* containing `Get All`, `Get By ID`, `Filter by City`).
* **Environment Variables:** Store `baseUrl = http://localhost:3000` once, and reuse `{{baseUrl}}/api/events` across all requests so you never hardcode ports repeatedly.

### 🧠 Quick Quiz 03: Diagnose the Failed Request

1. **Postman gets `404 Not Found` while the server is running:** Check the exact URL path, port number, leading slashes, and HTTP method (`GET` vs `POST`).
2. **`req.body` is `undefined` inside a `POST` route:** Ensure `app.use(express.json())` is placed **above** the route, and Postman's Body is set to **raw** $\rightarrow$ **JSON**.
3. **`GET /api/events/999` where ID `999` does not exist:** Return `404 Not Found` with a clear JSON message.

# 🛠️ Hands-On Lab: Build a Mini Events API

During the session lab, we built an in-memory read-only Events API and tested all endpoints in Postman.

### Starter Setup & Code

```bash
mkdir events-api && cd events-api
npm init -y
npm install express
```

### Routes to Implement & Reference Solution

| Method | Request URL | Expected Behavior | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/events` | Return all sample events | `200` |
| `GET` | `/api/events?city=Cairo` | Filter events by city (case-insensitive) | `200` |
| `GET` | `/api/events/:id` | Return one event by ID, or `404` if missing | `200` / `404` |

```javascript
// server.js — Complete Lab Solution
const express = require('express');
const app = express();

const events = [
  { id: 1, name: 'Tech Meetup', city: 'Cairo' },
  { id: 2, name: 'Design Day', city: 'Giza' },
  { id: 3, name: 'Node Workshop', city: 'Cairo' },
];

// GET /api/events (supports optional ?city= filter)
app.get('/api/events', (req, res) => {
  const { city } = req.query;

  if (city) {
    const filtered = events.filter(
      (event) => event.city.toLowerCase() === city.toLowerCase()
    );
    return res.status(200).json(filtered);
  }

  res.status(200).json(events);
});

// GET /api/events/:id
app.get('/api/events/:id', (req, res) => {
  const eventId = Number(req.params.id);
  const event = events.find((item) => item.id === eventId);

  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }

  res.status(200).json(event);
});

app.listen(3000, () => {
  console.log('Events API running on http://localhost:3000');
});
```

# 📌 Session Recap, Practical Task & Next Session

### Key Takeaways

* ✅ **HTTP Contract:** Every request uses a method, URL, headers, and optional body; every response returns a status code, headers, and representation.
* ✅ **Status Codes Matter:** `2xx` = Success, `4xx` = Client Error, `5xx` = Server Error.
* ✅ **Express Data Extraction:** `req.params` identifies a resource; `req.query` filters lists; `req.body` (with `express.json()`) reads submitted JSON.
* ✅ **Middleware Order:** Body parsers and loggers go **before** routes; error handlers `(err, req, res, next)` go **after** routes.
* ✅ **REST & Postman:** Design noun-based URLs and verify every endpoint thoroughly in Postman.

### 🛠️ Practical Task (Tech): Build a Books REST API

Build an in-memory REST API (`server.js`) using **Node.js** and **Express.js** to manage a collection of books.

#### Setup Commands

```bash
mkdir books-api && cd books-api
npm init -y
npm install express
node server.js
```

#### Starter File Guidelines

Start from the provided [`Task/server.js`](./Task/server.js) starter file and implement your route logic inside the existing `TODO` handlers. Keep the initial `books` array structure and endpoint paths unchanged—there is no need to add external databases or extra architectural layers.

#### Requirements Checklist

* **Server Configuration:**
  * Set `PORT` to a valid port number (e.g., `3000`).
  * Register `app.use(express.json())` middleware before routes.
  * Log a startup confirmation message inside `app.listen()`.
* **Endpoints:**
  1. **`GET /books`:**
     * Returns all books with `200 OK`.
     * If a `year` query parameter is provided (e.g., `GET /books?year=2008`), convert it to a number and return only books published **after** that year (`book.year > year`).
     * Return `400 Bad Request` if `year` is not a valid number (`isNaN(Number(year))`).
  2. **`GET /books/:id`:**
     * Finds and returns the book matching `:id` (`200 OK`), or returns `404 Not Found` with a descriptive JSON error message.
  3. **`POST /books`:**
     * Expects `{ "title": "...", "author": "...", "year": 1937 }` in `req.body`.
     * Validates that `title`, `author`, and `year` exist and `year` is a valid number (otherwise returns `400 Bad Request`).
     * Assigns a unique `id`, pushes the book into `books`, and responds with `201 Created` and the new book object.
  4. **`DELETE /books/:id`:**
     * Removes the book matching `:id` from `books` and returns the deleted book or a confirmation JSON message (`200 OK`), or `404 Not Found` if missing.
* **Testing:** Test all endpoints and edge cases (`200`, `201`, `400`, `404`) using **Postman** or **EchoAPI**.

### 🎤 Presentation Task (Non-Tech): Trace Three HTTP Requests

At the start of **Session 04**, one volunteer will give a **5-minute live walkthrough** (no coding required) analyzing these three raw HTTP requests:

```http
GET /api/events/12

GET /api/events?city=Cairo&date=2026-12-10

POST /api/feedback
Content-Type: application/json

{
  "message": "Great event",
  "rating": 5
}
```

**Presenter Checklist:**
1. Identify the **HTTP Method** and **Path** for each request.
2. Classify all incoming values into **Route Params (`req.params`)**, **Query Parameters (`req.query`)**, or **JSON Body fields (`req.body`)**.
3. Answer: *Which Express middleware is required so `req.body` is not `undefined`?*

> 🔜 **Next Session:** *CRUD + API Structure* — Turning today's API foundations into a clean, modular backend project structure.