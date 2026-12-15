const router = require("express").Router();
const controller = require("../controllers/user.controller");
const { validateId } = require("../middleware/error.middleware");

// TODO: Wire up GET /, POST /, GET /:id, PATCH /:id (or PUT /:id), DELETE /:id
//       (use validateId on /:id routes)

module.exports = router;
