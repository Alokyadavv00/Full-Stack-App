/**
 * Content Routes
 *
 * Defines the API routes for content management.
 */

const express = require("express");
const router = express.Router();
const { createContent } = require("../controllers/contentController");

/**
 * POST /api/content
 * Accepts content form data and returns validated content or errors.
 */
router.post("/", createContent);

module.exports = router;
