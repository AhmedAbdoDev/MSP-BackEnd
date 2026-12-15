# Level 1 — Backend Development

## Overview

Level 1 is the foundational track of the Backend Development training program. It takes trainees from core client-server and networking concepts to designing, building, securing, documenting, and deploying backend APIs using Node.js and its ecosystem.

Each session pairs conceptual instruction with a practical task and verifiable repository or API evidence, progressing incrementally toward complete backend project milestones.

---

## What You'll Learn

By completing Level 1, trainees will be able to:

- **Backend & Networking Foundations:** Explain the responsibilities of a backend server, trace the full client-server request/response lifecycle, and reason about IP addresses, ports, DNS, TCP/UDP, and HTTP/HTTPS.
- **JavaScript & Node.js Execution:** Apply essential JavaScript patterns for backend logic, work with Node.js core modules and `npm` packages, and reason about synchronous vs. asynchronous execution.
- **RESTful API Engineering:** Build structured REST APIs using Express.js, handle routing, middleware, query/path parameters, request payloads, and standard HTTP status codes.
- **Data Persistence & Modeling:** Integrate MongoDB with Mongoose schemas, models, validation rules, and CRUD database operations.
- **Authentication & Authorization:** Implement user registration and login flows with password hashing, JWT-based authentication, protected routes, and role-based access control.
- **Code Organization & Type Safety:** Structure applications using clean separation of concerns (controllers, services, and models) and apply TypeScript to enforce stronger contracts in backend code.
- **Documentation, Testing & Deployment:** Test APIs systematically with Postman, document endpoints using Swagger / OpenAPI, manage environment variables, and deploy live backend services.

---

## Technologies & Tools

The table below outlines the core technologies and tools used across Level 1:

| Category | Technologies & Tools |
|----------|----------------------|
| **Programming Languages** | JavaScript (ES6+), TypeScript |
| **Runtime Environment** | Node.js |
| **Backend Framework** | Express.js |
| **Database & ODM** | MongoDB, Mongoose |
| **API Testing & Documentation** | Postman, Swagger / OpenAPI |
| **Version Control** | Git, GitHub |
| **Deployment** | Railway |

---

## Session Progress

Only delivered sessions are listed below. This table is updated after each completed session.

| Session | Topics Covered | Task / Assignment | Status |
|---------|----------------|-------------------|--------|
| [Session 01 — Backend Foundations + Node.js](./Session-01/README.md) | Backend role, Client-Server architecture, request/response lifecycle, networking basics, IP addresses & ports, TCP vs. UDP, DNS, HTTP vs. HTTPS, Node.js introduction, required JavaScript fundamentals | — | Completed |
| [Session 02 — Asynchronous JavaScript & Node.js Core Runtime](./Session-02/README.md) | Blocking vs. non-blocking I/O, Callbacks & Callback Hell, Promises (`all`, `allSettled`, `race`, `any`), `async/await` & error handling, Engine vs. Runtime, V8, `libuv` & Thread Pool, Built-in Core Modules, Event Loop phases & microtasks, `EventEmitter`, `worker_threads` | CLI Order Processor (`orders.js`) + Async Evolution Recap Presentation | Completed |
| [Session 03 — HTTP & Express.js](./Session-03/README.md) | HTTP request/response anatomy, HTTP methods & idempotency, status codes (`1xx`–`5xx`), Express server setup & routing, route parameters (`req.params`), query strings (`req.query`), JSON body parsing (`express.json()`), middleware pipeline & order, centralized error handling, REST API design patterns, API testing & collections with Postman | Books REST API (`server.js`) + HTTP Request Tracing Presentation | Completed |
| [Joint Session — Git & GitHub](./Git-and-GitHub/README.md) *(All MSP Tracks)* | Basic Terminal commands, Version Control Systems (VCS), repository setup & identity, Working Directory vs. Staging Area, commits & history, local undo (`git reset`), GitHub & remote repos (`origin`), `.gitignore`, branching & merging, Pull Requests (PRs), resolving merge conflicts, safe team undo (`git revert`) | Live Hands-On Labs & Team Pull Request Workflow (`MSP-Git-Playground`) | Completed |
| [Session 04 — CRUD Operations & 4-Layer API Architecture](./Session-04/README.md) | Complete CRUD endpoints (`POST`, `GET`, `PATCH`/`PUT`, `DELETE`), standardized JSON response contract (`{ success, message, data? }`), HTTP status codes (`200`, `201`, `400`, `404`, `500`), centralized error handling (`next(err)`), 4-layer backend architecture (Routes, Controllers, Services, Models), one-way dependency flow, refactoring single-file servers into modular projects, testing API contracts in Postman | Library Books CRUD API (`Task/`) + 4-Layer Request Tracing Presentation | Completed |
| [Session 05 — MongoDB, Mongoose & Validation](./Session-05/README.md) | Why databases & SQL vs. NoSQL, BSON documents, collections & `ObjectId`, embedding vs. referencing, MongoDB Atlas & `.env` setup, `mongosh` CRUD & query operators, Mongoose schemas, validation rules (`required`, `min`/`max`, `enum`, `unique`, `select: false`, `timestamps`) & `runValidators: true`, Mongoose CRUD methods, Express + MongoDB 4-layer integration, centralized error handling (`ValidationError`, `CastError`, `11000` -> `400`/`404`/`409`/`500`) | Library Database API (`Task/` — `Books` & `Users`) + SQL vs. NoSQL Presentation | Completed |
---

## Learning Approach

Level 1 follows a hands-on, evidence-driven workflow:

1. **Understand the Fundamentals:** Build a clear mental model of how data moves across the network and how server-side applications process requests before relying on abstractions.
2. **Guided Practical Tasks:** Reinforce every session through focused coding exercises and verifiable deliverables (working repositories, commit history, and API tests).
3. **Incremental Project Milestones:** Apply concepts progressively across structured project stages—from in-memory REST routing to persistent database integration, authentication, clean architecture, and live deployment.

---

## Repository Navigation

- [Repository Home](../README.md) — Program overview and track directory.
- [Session 01 — Backend Foundations + Node.js](./Session-01/README.md) — Core concepts, notes, and walkthroughs for the first session.
- [Session 01 — Prerequisites & Setup](./Session-01/Prerequisites/README.md) — Required local environment setup (Node.js 26, Visual Studio Code, and Postman).
- [Joint Session — Git & GitHub](./Git-and-GitHub/README.md) — Version control, branching, Pull Requests, and collaborative GitHub workflows (prerequisite for upcoming backend project submissions).
- [Session 04 — CRUD Operations & 4-Layer API Architecture](./Session-04/README.md) — Modular Express project structure, CRUD endpoints, standardized responses, and starter/task codebases.
- [Session 05 — MongoDB, Mongoose & Validation](./Session-05/README.md) — MongoDB fundamentals, Mongoose schemas & validation, central error handling, hands-on labs, and Library Database task.