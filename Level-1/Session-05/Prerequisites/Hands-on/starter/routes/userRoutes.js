const router = require("express").Router();
const c = require("../controllers/userController");
const { validateId } = require("../middleware/userMiddleware");

router.get("/", c.getUsers); // provided

// HANDS-ON 02: wire the routes
// TODO: POST   /      -> c.createUser
// TODO: GET    /:id   -> validateId, c.getUser
// TODO: DELETE /:id   -> validateId, c.deleteUser

module.exports = router;
