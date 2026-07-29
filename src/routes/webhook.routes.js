const express = require("express");
const router = express.Router();

const webhookController = require("../controllers/webhook.controller");

// Health Check
router.get("/health", webhookController.health);

// WAHA Webhook
router.post("/webhook", webhookController.webhook);

// Keyword Testing
router.post("/test/keyword", webhookController.testKeyword);

router.get("/waha", webhookController.waha);

router.get("/session", webhookController.session);

router.get("/test/labels", webhookController.testLabels);

router.get("/test/create", webhookController.testCreate);

module.exports = router;