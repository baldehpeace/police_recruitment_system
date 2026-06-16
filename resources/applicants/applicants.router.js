const router = require("express").Router();

const controller = require("./applicants.controller");

router.post("/", controller.createApplicant);

router.get("/", controller.getApplicants);

router.get("/:id", controller.getApplicantById);

router.put("/:id", controller.updateApplicant);

router.delete("/:id", controller.deleteApplicant);

module.exports = router;