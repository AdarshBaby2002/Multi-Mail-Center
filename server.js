const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ================================
//   SEND EMAILS FROM MULTIPLE IDs
// ================================
app.post("/send-emails", async (req, res) => {
    const { senders, receiver, subject, message } = req.body;

    if (!senders || senders.length === 0) {
        return res.status(400).json({ error: "No sender accounts provided." });
    }

    let results = [];

    for (const s of senders) {
        try {
            // Create mail transporter
            let transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: s.email,
                    pass: s.password
                }
            });

            // Send email
            await transporter.sendMail({
                from: s.email,
                to: receiver,
                subject,
                text: message
            });

            results.push({ email: s.email, status: "sent" });
        } catch (err) {
            results.push({ email: s.email, status: "failed", error: err.message });
        }
    }

    res.json({ message: "Process complete", results });
});


// Run the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
