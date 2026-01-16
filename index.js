const express = require("express");
const nodemailer = require("nodemailer");

const app = express();

// -----------------------------
// Documentation + Form Page
// -----------------------------
app.get("/", (req, res) => {
    res.send(`<title>Mail Tree 🌳 Dynamic Email Sender</title>
        <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-1139RJSQ9F"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-1139RJSQ9F');
</script>
    <h1>Mail Tree 🌳 Dynamic Email Sender</h1>
    <p>This server allows sending emails dynamically with the following configurable fields:</p>
    <ul>
      <li><b>from</b> – sender email (Gmail/Outlook/etc.)</li>
      <li><b>pass</b> – sender email password or app password</li>
      <li><b>service</b> – email service (e.g., gmail, outlook, yahoo)</li>
      <li><b>to</b> – recipient email (mandatory)</li>
      <li><b>subject</b> – email subject (optional)</li>
      <li><b>message</b> – email body (optional)</li>
    </ul>

    <h3>Example GET Request:</h3>
    <pre>
        <code>
https://mailtree.vercel.app/send?from=sender_email@example.com
&pass=APP_PASSWORD&service=gmail
&to=recipient_email@example.com abc
&subject=Mail Tree 🌳
&message=mailtree%20is%20awesome!
        </code>
    </pre>

    <h3>Test Form:</h3>
    <form action="/send" method="get">
        <label>
            Service:<br> <input name="service" placeholder="gmail" required />
        </label><br/><br/>
        <label>
            Sender Email:<br> <input name="from" placeholder="your_email@gmail.com" required />
        </label><br/><br/>
        <label>
            Email Password / App Password:<br> <input name="pass" placeholder="app_password" required />
        </label><br/><br/>
        <label>
            Recipient Email:<br> <input name="to" placeholder="recipient@gmail.com" required />
        </label><br/><br/>
        <label>
            Subject:<br> <input name="subject" />
        </label><br/><br/>
        <label>
            Message:<br> <textarea name="message"></textarea>
        </label><br/><br/>
      <button type="submit">Send Email</button>
    </form>
  `);
});

// -----------------------------
// Email Sending Route
// -----------------------------
app.get("/send", async (req, res) => {
    let { from, pass, to, subject = "", message = "", service = "gmail" } = req.query;

    // Validate mandatory fields
    if (!to) return res.send("⚠️ Recipient email is required (to missing)");
    if (!from || !pass) return res.send("⚠️ Sender email and password are required");

    // Cleanup recipient: only first word/email
    to = to.trim().split(/\s+/)[0];

    // Create transporter dynamically
    const transporter = nodemailer.createTransport({
        service: service.toLowerCase(), // service like 'gmail', 'outlook'
        auth: { user: from, pass: pass }
    });

    try {
        await transporter.sendMail({
            from,
            to,
            subject,
            html: message ? `<p>${message}</p>` : ""
        });

        res.send(`✅ Email sent successfully to: ${to} using service: ${service}`);
    } catch (error) {
        res.status(500).send("❌ Error: " + error.message);
    }
});

// -----------------------------
// Start Server
// -----------------------------
app.listen(3000, () => console.log("Server running on port 3000"));
