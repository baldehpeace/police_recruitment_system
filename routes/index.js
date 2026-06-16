const router = require("express").Router();

const usersRouter = require("../resources/users/users.router");

const applicantsRouter = require("../resources/applicants/applicants.router");

router.use("/users", usersRouter);

router.use("/applicants", applicantsRouter);

module.exports = router;