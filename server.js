
const express = require("express");
const cors = require("cors");
const webpush = require("web-push");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const publicKey = process.env.VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;
const subject = process.env.VAPID_SUBJECT;

if (!publicKey || !privateKey || !subject) {
    console.error("Missing VAPID environment variables.");
    process.exit(1);
}

webpush.setVapidDetails(
    subject,
    publicKey,
    privateKey
);

app.get("/", (req, res) => {
    res.send("Medicine Reminder backend is running!");
});

app.get("/api/vapid-public-key", (req, res) => {
    res.json({ publicKey });
});

app.listen(PORT, () => {
    console.log(`Medicine Reminder server running on port ${PORT}`);
});
