const router = require("express").Router();
const controller = require("../controllers/book.controller");

router.get("/:id", controller.getOne);

//TODO: Add the missing endpoints.

module.exports = router;
