require('dotenv').config(); // Load .env
const nodemailer = require("nodemailer");

// Gmail transporter using .env
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

// ===== EJS / Browser =====
exports.mailForm = (req, res) => {
    res.render("mail"); 
};

exports.sendMailFromForm = async (req, res) => {
    try {
        const { name, email } = req.body;

        await transporter.sendMail({
            from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_EMAIL}>`,
            to: email,
            subject: "Hello From Node.js",
            html: `<h2>Hello ${name}</h2>
                   <p>This mail was sent using <b>EJS Form</b>.</p>`
        });

        res.render("success", { name, email });

    } catch (err) {
        res.send("Mail sending failed: " + err.message);
    }
};

// ===== API / Postman =====
exports.sendMailAPI = async (req, res) => {
    try {
        const { name, email } = req.body;

        await transporter.sendMail({
            from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_EMAIL}>`,
            to: email,
            subject: "Hello from API",
            html: `<h2>Hi ${name}</h2>
                   <p>This mail was sent using the API (Postman).</p>`
        });

        res.json({ status: true, message: "Mail sent successfully" });

    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
};
