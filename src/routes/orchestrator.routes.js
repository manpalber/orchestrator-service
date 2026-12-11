const express = require("express");
const { health, createExecution } = require("../controllers/orchestrator.controller");

const router = express.Router();
router.get("/health", health);
router.post("/executions", createExecution);

module.exports = router;
