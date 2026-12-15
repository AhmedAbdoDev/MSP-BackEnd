# 🚀 Session 05 — MongoDB, Mongoose & Validation

### 📊 [Session Slides](https://docs.google.com/presentation/d/11cI-xGfSh-BfRm0wiswq9-VoR4wt2a8n) · 🛠️ [Prerequisites & Starter](./Prerequisites/README.md) · 💻 [Practical Task](./Task/README.md) · 📚 [Level 1 Home](../README.md)

> *"From 'why do we need a database?' to a persistent Node.js API that validates and saves data for real."*

Welcome to **Session 05** of the **MSP Backend Bootcamp**. In this session, we replace temporary in-memory JavaScript arrays with **MongoDB**—exploring why databases exist, **SQL vs. NoSQL**, **Documents & Collections**, **ObjectId**, **Embedding vs. Referencing**, **MongoDB Shell (`mongosh`)**, **Mongoose Schemas & Validation**, and full **Express + MongoDB Integration** with centralized error handling.

## 📖 Table of Contents

- [🎯 Session Overview & Recap](#-session-overview--recap)
  - [Learning Objectives](#learning-objectives)
  - [Last Session Member Presentation](#last-session-member-presentation)
- [Part 1 — Why Databases & SQL vs. NoSQL](#part-1--why-databases--sql-vs-nosql)
  - [1. The Problem: Data Disappears](#1-the-problem-data-disappears)
  - [2. Files Help, But Are Not Enough](#2-files-help-but-are-not-enough)
  - [3. SQL: The Relational Answer & Where It Hurts](#3-sql-the-relational-answer--where-it-hurts)
  - [4. NoSQL & Document Databases](#4-nosql--document-databases)
  - [5. Flexible Schema Does Not Mean "No Structure"](#5-flexible-schema-does-not-mean-no-structure)
  - [6. Vocabulary: SQL vs. MongoDB](#6-vocabulary-sql-vs-mongodb)
- [Part 2 — MongoDB Fundamentals & Shell CRUD](#part-2--mongodb-fundamentals--shell-crud)
  - [7. Documents, BSON & `ObjectId`](#7-documents-bson--objectid)
  - [8. Data Modeling: Embed vs. Reference](#8-data-modeling-embed-vs-reference)
  - [9. Setup: MongoDB Atlas & `.env`](#9-setup-mongodb-atlas--env)
  - [10. CRUD & Query Operators in `mongosh`](#10-crud--query-operators-in-mongosh)
- [Part 3 — Mongoose: Schemas, Models & Validation](#part-3--mongoose-schemas-models--validation)
  - [11. Why Mongoose? & Connecting from Node.js](#11-why-mongoose--connecting-from-nodejs)
  - [12. Schema Types, Options & Validation Rules](#12-schema-types-options--validation-rules)
  - [13. Handling Validation Errors](#13-handling-validation-errors)
  - [14. Mongoose CRUD Methods](#14-mongoose-crud-methods)
- [Part 4 — API + Database Integration](#part-4--api--database-integration)
  - [15. Connecting Express Architecture to MongoDB](#15-connecting-express-architecture-to-mongodb)
  - [16. Controllers, Routes & Server Wiring](#16-controllers-routes--server-wiring)
  - [17. Central Error Handling Middleware](#17-central-error-handling-middleware)
  - [18. Testing with Postman: The Evidence](#18-testing-with-postman-the-evidence)
- [🛠️ Hands-On Labs](#️-hands-on-labs)
  - [Starter Setup (`Prerequisites/`)](#starter-setup-prerequisites)
  - [Hands-On 01: Write the User Schema (`models/userModel.js`)](#hands-on-01-write-the-user-schema-modelsusermodeljs)
  - [Hands-On 02: User CRUD API (`controllers/userController.js`)](#hands-on-02-user-crud-api-controllersusercontrollerjs)
- [📌 Session Recap, Practical Task & Next Session](#-session-recap-practical-task--next-session)
  - [Key Takeaways](#key-takeaways)
  - [🛠️ Practical Task (Tech): Library Database with MongoDB (`Books` & `Users`)](#️-practical-task-tech-library-database-with-mongodb-books--users)
  - [🎤 Presentation Task (Non-Tech): SQL vs. NoSQL](#-presentation-task-non-tech-sql-vs-nosql)

## 🎯 Session Overview & Recap

### Learning Objectives

By the end of this session, you will be able to:

1. **Understand Database Fundamentals:** Explain why RAM and flat files fail at scale and compare **Relational (SQL)** vs. **Document (NoSQL)** databases.
2. **Work with MongoDB & `mongosh`:** Structure BSON documents, understand `ObjectId`, choose between **embedding** and **referencing**, and run shell queries.
3. **Define Mongoose Schemas & Validation:** Connect Node.js to MongoDB, enforce strict data rules at the schema level, and perform promise-based CRUD.
4. **Integrate Database Persistence into Express:** Wire routes, controllers, services, models, and a central error handler (`400`, `404`, `409`, `500`), verified with Postman.

### Last Session Member Presentation

At the start of Session 05, a member delivered a 5-minute walkthrough tracing **`GET /api/books/42`** across all four layers—explaining how the route matches `/api/books/:id`, how the controller extracts `req.params.id`, how the service delegates lookup to the model, and how the API returns `200 OK` vs. `404 Not Found`.

# Part 1 — Why Databases & SQL vs. NoSQL

## 1. The Problem: Data Disappears

Storing application records inside an in-memory JavaScript array (`const events = []`) breaks down quickly:

- **Lost on Restart or Crash:** RAM is volatile; restarting the server or deploying an update wipes all user data.
- **Limited by Memory:** Millions of records cannot fit inside a single Node.js process.
- **Not Shared:** Running multiple server instances gives each process its own isolated copy of the array.

## 2. Files Help, But Are Not Enough

Saving data to a local `.json` file survives restarts, but introduces severe bottlenecks:

- **Slow Writes:** Updating a single record requires reading, parsing, and rewriting the entire file.
- **Concurrency Corruption:** Two simultaneous requests writing at once can overwrite each other or corrupt the file.
- **No Indexing or Rules:** Searching requires scanning every line, with zero built-in type checking or access permissions.

> 💡 **What a Database Gives You:** **Persistence** (safe disk storage), **Fast Queries** (indexes instead of full scans), **Concurrency** (safe multi-user access), and **Integrity & Security** (schema rules, users, and permissions).

## 3. SQL: The Relational Answer & Where It Hurts

Relational databases (**MySQL, PostgreSQL, SQL Server**) organize data into strict tables of rows and columns linked by foreign keys, offering strong **ACID** transactions and **JOINs**. However, modern web apps hit four friction points:

| Pain Point | Why It Hurts Rapid App Development |
| :--- | :--- |
| **Rigid Schema** | Adding a field requires `ALTER TABLE` and database migrations. |
| **Shape Mismatch** | Nested JavaScript objects must be split across multiple tables and joined back. |
| **Varied Data** | Items with optional attributes leave tables full of empty `NULL` columns. |
| **Horizontal Scaling** | Distributing relational tables with heavy `JOIN`s across many servers is complex. |

## 4. NoSQL & Document Databases

**NoSQL ("Not Only SQL")** encompasses four main families:

- **Document (`MongoDB`):** JSON-like documents; ideal for evolving application data.
- **Key-Value (`Redis`):** Ultra-fast lookups by key; used for caching and sessions.
- **Wide-Column (`Cassandra`):** Massive write-heavy workloads distributed across clusters.
- **Graph (`Neo4j`):** Connected data such as social networks and recommendation engines.

**Why MongoDB Fits Node.js:** Documents match JavaScript object shapes directly—no object-relational impedance mismatch—and new fields can be added per document without table migrations.

## 5. Flexible Schema Does Not Mean "No Structure"

```text
SQL (Strict Table)        ──▶ Every row has identical columns; safe but rigid.
NoSQL + Mongoose (Sweet Spot) ──▶ Core fields are validated; optional fields stay flexible.
Raw NoSQL (No Rules)      ──▶ Any shape accepted; typos and missing fields cause chaos.
```

> 🎯 **Takeaway:** Core fields (`name`, `email`, `password`) are strictly required and validated via Mongoose, while optional fields (`bio`, `profilePicture`, `reels`) take advantage of MongoDB's document flexibility.

## 6. Vocabulary: SQL vs. MongoDB

| SQL Concept | MongoDB Equivalent | Notes |
| :--- | :--- | :--- |
| **Database** | **Database** | Logical container for collections (e.g., `library_db`) |
| **Table** | **Collection** | Groups related documents (e.g., `books`, `users`) |
| **Row** | **Document** | Single BSON record inside a collection |
| **Column** | **Field** | Key-value pair inside a document |
| **Primary Key** | **`_id` (`ObjectId`)** | Generated automatically on insert if omitted |
| **`JOIN`** | **Embedding or `$lookup`** | Store nested arrays/objects directly or reference `_id` |

# Part 2 — MongoDB Fundamentals & Shell CRUD

## 7. Documents, BSON & `ObjectId`

MongoDB stores documents internally as **BSON (Binary JSON)**, extending JSON with rich data types like `Date` and `ObjectId` (max document size: **16 MB**).

```javascript
{
  _id: ObjectId('65f1c0a2e4b0a1b2c3d4e5f6'), // 12-byte unique identifier
  title: 'Hack Night',
  rating: 5,
  date: ISODate('2026-12-10'),
  location: { city: 'Cairo', venue: 'Hall A' }, // Embedded sub-document
  tags: ['tech', 'coding']                      // Array field
}
```

- **Anatomy of an `ObjectId` (12 bytes / 24 hex chars):** `4 bytes` timestamp + `5 bytes` random machine/process value + `3 bytes` incrementing counter.
- **Watch Out:** `_id` is an `ObjectId` instance, not a plain string—compare using `.equals()` or `.toString()`.

## 8. Data Modeling: Embed vs. Reference

| Strategy | When to Use | Example |
| :--- | :--- | :--- |
| **Embed** *(One Document)* | Child data belongs to the parent, is small/bounded, and is always read together. | Event speakers, order line items, user address. |
| **Reference** *(Two Collections)* | Data is shared across documents, updated independently, or grows without bound. | `organizer: ObjectId('...')` pointing to `users`, post comments. |

## 9. Setup: MongoDB Atlas & `.env`

Store connection strings and secrets in `.env` (never commit `.env` to GitHub):

```env
# Cloud (MongoDB Atlas Free M0 Cluster)
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/library_db

# Local Alternative (MongoDB Community Server)
MONGO_URI=mongodb://127.0.0.1:27017/library_db

PORT=3000
```

> 🔒 **Atlas Checklist:** Create an M0 cluster $\rightarrow$ create a database user (URL-encode special password characters) $\rightarrow$ whitelist your IP in **Network Access** $\rightarrow$ copy the driver connection string.

## 10. CRUD & Query Operators in `mongosh`

```javascript
// CREATE
db.events.insertOne({ title: 'Hack Night', city: 'Cairo', rating: 5 })

// READ (with filter, projection, sort & limit)
db.events.find({ city: 'Cairo', rating: { $gte: 4 } }, { title: 1, _id: 0 })
  .sort({ rating: -1 })
  .limit(5)

// UPDATE ($set modifies only the specified field)
db.events.updateOne({ title: 'Hack Night' }, { $set: { rating: 5 } })

// DELETE
db.events.deleteOne({ title: 'Hack Night' })
```

- **Comparison Operators:** `$gt`, `$gte`, `$lt`, `$lte`, `$ne`, `$in`
- **Logical Operators:** `$and`, `$or`, `$not`
- **Update Operators:** `$set`, `$inc`, `$push`, `$addToSet`

# Part 3 — Mongoose: Schemas, Models & Validation

## 11. Why Mongoose? & Connecting from Node.js

```text
Express App ──▶ Mongoose (Schemas & Validation) ──▶ MongoDB Driver ──▶ MongoDB
```

Install dependencies (`npm i mongoose dotenv`), load `require('dotenv').config()` at the top of your entry file, and connect before listening:

```javascript
// config/db.js
const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
```

## 12. Schema Types, Options & Validation Rules

- **Supported Schema Types:** `String`, `Number`, `Boolean`, `Date`, `[String]`, `ObjectId`, and nested objects.
- **Common Schema Options:** `required`, `default`, `trim`, `lowercase`, `unique` *(creates a unique index)*, `select: false` *(hides sensitive fields like passwords)*, and `{ timestamps: true }` *(auto-adds `createdAt` and `updatedAt`)*.

```javascript
// models/Event.js
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: 80,
    },
    rating: { type: Number, min: 1, max: 5, default: 3 },
    city: {
      type: String,
      enum: { values: ['Cairo', 'Giza'], message: '{VALUE} is not supported' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema); // maps to 'events' collection
```

## 13. Handling Validation Errors

- Mongoose automatically runs schema validators on `.create()` and `.save()`.
- **Crucial Trap:** `findByIdAndUpdate()` skips validators by default—always pass `{ new: true, runValidators: true }`.
- Invalid client input triggers `err.name === 'ValidationError'`, which should return **`400 Bad Request`** (not `500`).

## 14. Mongoose CRUD Methods

| Operation | Mongoose Method | Behavior & Notes |
| :--- | :--- | :--- |
| **Create** | `await Model.create(data)` | Validates and inserts a new document |
| **Read All** | `await Model.find(filter).sort(...)` | Returns an array (`[]` if no matches) |
| **Read One** | `await Model.findById(id)` | Returns the document or `null` if missing |
| **Update** | `await Model.findByIdAndUpdate(id, data, { new: true, runValidators: true })` | Returns updated doc (or `null` if missing) |
| **Delete** | `await Model.findByIdAndDelete(id)` | Deletes and returns deleted doc (or `null`) |

> ⚠️ **Always `await` Queries:** Omitting `await` returns a Mongoose `Query` object instead of the resolved document.

# Part 4 — API + Database Integration

## 15. Connecting Express Architecture to MongoDB

```text
Postman ──▶ Route ──▶ Controller ──▶ Service ──▶ Mongoose Model ──▶ MongoDB
```

Replacing in-memory arrays with Mongoose happens inside the **Model** and **Service** layers while keeping **Routes** and **Controllers** clean and focused on HTTP.

## 16. Controllers, Routes & Server Wiring

```javascript
// controllers/eventController.js
exports.getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.status(200).json(events);
  } catch (err) {
    next(err);
  }
};

exports.createEvent = async (req, res, next) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
};
```

```javascript
// app.js — Middleware Order Matters!
app.use(express.json());                                 // 1. Parse JSON body
app.use('/api/events', require('./routes/eventRoutes')); // 2. Mount routes
app.use(errorHandler);                                   // 3. Central error handler (ALWAYS LAST)
```

## 17. Central Error Handling Middleware

```javascript
// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, errors });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'Duplicate field value' });
  }

  console.error(err);
  return res.status(500).json({ success: false, message: 'Internal Server Error' });
};
```

## 18. Testing with Postman: The Evidence

| Request Scenario | Expected Status | What It Proves |
| :--- | :--- | :--- |
| `POST /api/resource` *(valid body)* | `201 Created` | Document validated, saved, and assigned an `_id` |
| `POST /api/resource` *(invalid body)* | `400 Bad Request` | Schema validation rules rejected bad input |
| `POST /api/users` *(duplicate email)* | `409 Conflict` | Unique index constraint enforced |
| `GET /api/resource` *(after server restart)* | `200 OK` | Data persists in MongoDB across restarts |
| `GET /api/resource/abc` *(malformed ID)* | `400 Bad Request` | Mongoose `CastError` caught cleanly |
| `GET /api/resource/<missing_id>` | `404 Not Found` | Valid ObjectId with `null` result handled properly |
| `PATCH /api/resource/:id` | `200 OK` | Document updated with `{ runValidators: true }` |
| `DELETE /api/resource/:id` | `200` / `204` | Document removed from the database |

# 🛠️ Hands-On Labs

All hands-on starter files and setup guides live inside [`Prerequisites/`](./Prerequisites/).

### Starter Setup (`Prerequisites/`)

```bash
cd Prerequisites/Hands-on/starter
npm install
# Create .env from .env.example and add your MONGO_URI
npm start
```

### Hands-On 01: Write the User Schema (`models/userModel.js`)

Implemented a `User` schema with:
- **Required fields:** `name` (trimmed, 2–50 chars), `age` (13–120), `email` (`unique`, `lowercase`, regex validated), and `password` (`minlength: 8`, `select: false`).
- **Optional fields:** `profilePicture` (default `''`), `bio` (max 160 chars), `reels` (`[String]`), `location`, plus `{ timestamps: true }`.

### Hands-On 02: User CRUD API (`controllers/userController.js`)

Implemented `createUser` (stripping `password` from the `201` response), `getUser` (`404` when `null`), and `deleteUser` (`404` when `null`), testing invalid payloads (`400`), malformed IDs (`400`), missing IDs (`404`), and duplicate emails (`409`).

# 📌 Session Recap, Practical Task & Next Session

### Key Takeaways

- ✅ **Persistence:** Databases replace volatile RAM and unsafe JSON files with durable, indexed, concurrent storage.
- ✅ **Document Modeling:** MongoDB stores BSON documents with automatic `ObjectId` keys; embed small owned sub-documents and reference shared collections.
- ✅ **Mongoose Rules:** Enforce types, `required`, `min`/`max`, `enum`, and `unique` in schemas, and always pass `{ new: true, runValidators: true }` on updates.
- ✅ **Central Error Handling:** Map `ValidationError` & `CastError` to `400`, missing documents to `404`, duplicate keys to `409`, and server bugs to `500`.

### 🛠️ Practical Task (Tech): Library Database with MongoDB (`Books` & `Users`)

Upgrade the **Library API** from Session 04 by connecting it to MongoDB (`library_db`) and implementing full Mongoose CRUD + validation for **both `Books` and `Users`** across the **4-Layer Architecture** (`Routes`, `Controllers`, `Services`, `Models`):

```text
library-api/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── book.model.js
│   │   └── user.model.js
│   ├── services/
│   │   ├── book.service.js
│   │   └── user.service.js
│   ├── controllers/
│   │   ├── book.controller.js
│   │   └── user.controller.js
│   ├── routes/
│   │   ├── book.route.js
│   │   └── user.route.js
│   └── middleware/
│       └── error.middleware.js
├── .env          # MONGO_URI & PORT (do NOT push to GitHub)
└── package.json

// DB: library_db | Collections: books, users
```

- **Task Folder:** [`./Task/`](./Task/)
- **Full Instructions, Schemas & Submission Checklist:** See [`./Task/README.md`](./Task/README.md).
- **Deliverable:** Working `/api/books` and `/api/users` CRUD endpoints tested in Postman (screenshots of all CRUD + error requests) + code pushed to GitHub **without `.env` or `node_modules`**.

### 🎤 Presentation Task (Non-Tech): SQL vs. NoSQL

At the beginning of **Session 06**, one member will deliver a **5 to 7 minute presentation** (no code required) answering: *"What changed in modern application data that made NoSQL appear?"*

1. **SQL Recap:** Tables, fixed schemas, relations/JOINs, and where SQL excels.
2. **NoSQL Overview:** Document, key-value, graph, and wide-column models; flexible schemas and horizontal scaling.
3. **The Need (Data Change):** Volume, variety, and velocity of modern web/mobile/social JSON data.
4. **Compare & Choose:** Present a comparison table plus one real-world example where **SQL wins** and one where **NoSQL wins**.