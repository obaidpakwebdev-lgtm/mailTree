const express = require("express");
const nodemailer = require("nodemailer");

const app = express();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "obaidpakwebdev@gmail.com",
        pass: "uvvh jijw kmrm othx"
    }
});

app.get("/", async (req, res) => {
    let { to, subject = "", message = "", from = "" } = req.query;

    // recipient mandatory
    if (!to) {
        return res.send("⚠️ Recipient email zaroori hai (to missing)");
    }

    try {
        await transporter.sendMail({
            from, // sender fixed
            to,
            subject, // empty by default
            html: message ? `<p>${message}</p>` : ""
        });

        res.send("✅ Email send successfully!");
    } catch (error) {
        res.status(500).send("❌ Error: " + error.message);
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
