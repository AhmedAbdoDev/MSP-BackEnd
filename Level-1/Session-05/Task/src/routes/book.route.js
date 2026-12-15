const router = require("express").Router();
const controller = require("../controllers/book.controller");
const { validateId } = require("../middleware/error.middleware");

router.post("/", controller.createBook);
router.get("/", controller.getAll);
router.get("/:id", validateId, controller.getOne);
router.put("/:id", validateId, controller.updateBook);
router.delete("/:id", validateId, controller.deleteBook);

module.exports = router;
