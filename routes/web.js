const express = require('express');
const router = express.Router();
const mailController = require("../controllers/mailController");

router.get("/send-mail-form", mailController.mailForm);
router.post("/send-mail-form", mailController.sendMailFromForm);

module.exports = router;
