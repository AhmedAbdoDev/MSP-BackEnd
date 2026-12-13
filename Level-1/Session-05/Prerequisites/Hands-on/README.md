# Session 05 Hands-On: Users API

Two copies of the same project:

- `starter/`  : work here. It runs as-is, with TODOs for you to complete.


```
starter/
  app.js                       server entry (given)
  models/userModel.js          Hands-On 02: write the schema
  controllers/userController.js Hands-On 03: write 3 functions
  routes/userRoutes.js         Hands-On 03: wire the routes
  middleware/userMiddleware.js validateId, notFound, errorHandler (given)
  .env.example  package.json  .gitignore
```

## Run it

```bash
cd starter
npm install
cp .env.example .env        # Windows PowerShell: copy .env.example .env
# edit .env if you use Atlas
npm run dev
```

## The User fields

| Field | Type | Rules |
|---|---|---|
| name | String | **required**, trimmed, 2 to 50 characters |
| age | Number | **required**, 13 to 120 |
| email | String | **required**, unique, lowercase, valid format |
| password | String | **required**, at least 8 characters, hidden from queries |
| profilePicture | String | optional, default empty |
| bio | String | optional, max 160 characters |
| reels | [String] | optional, list of urls |
| location | String | optional |

## Test in Postman

| Request | Expected |
|---|---|
| POST /api/users (valid body) | 201, no password in response |
| POST /api/users (name "A", age 5, email "x", password "123") | 400 with messages |
| POST /api/users (same email twice) | 409 |
| GET /api/users | 200, list |
| GET /api/users/abc | 400 |
| GET /api/users/<valid but missing id> | 404 |
| DELETE /api/users/:id | 204 |

Valid body example:

```json
{ "name": "Sara", "age": 22, "email": "sara@mail.com", "password": "pass1234", "bio": "Backend learner" }
```
