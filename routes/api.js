const express = require('express');
const router = express.Router();
const mailController = require("../controllers/mailController");

// API route
router.post("/send-mail", mailController.sendMailAPI);

module.exports = router;
