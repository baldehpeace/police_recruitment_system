const router = require("express").Router();

const controller = require("./users.controller");

router.post("/", controller.createUser);

router.get("/", controller.getUsers);

router.get("/:id", controller.getUserById);

router.put("/:id", controller.updateUser);

router.delete("/:id", controller.deleteUser);

module.exports = router;