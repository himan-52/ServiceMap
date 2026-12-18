
const express = require("express");
const router = express.Router();

const {
  getServices,
  createService,
  deleteService,
  addDependency,
  getImpact,
} = require("../controllers/serviceController");

router.get("/", getServices);
router.post("/", createService);
router.delete("/:id", deleteService);
router.post("/:id/dependencies/:dependencyId", addDependency);
router.get("/:id/impact", getImpact);

module.exports = router;
