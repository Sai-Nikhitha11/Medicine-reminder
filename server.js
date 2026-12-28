
const express = require("express");
const cors = require("cors");
const webpush = require("web-push");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// VAPID configuration
const publicKey = process.env.VAPID_PUBLIC_KEY;
const privateKey = process.env.VAPID_PRIVATE_KEY;
const subject = process.env.VAPID_SUBJECT;

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!publicKey || !privateKey || !subject) {
    console.error("Missing VAPID environment variables.");
    process.exit(1);
}

if (!supabaseUrl || !supabaseSecretKey) {
    console.error("Missing Supabase environment variables.");
    process.exit(1);
}

webpush.setVapidDetails(
    subject,
    publicKey,
    privateKey
);

// Backend health check
app.get("/", (req, res) => {
    res.send("Medicine Reminder backend is running!");
});

// Public VAPID key for the website
app.get("/api/vapid-public-key", (req, res) => {
    res.json({ publicKey });
});

// Test Supabase connection
app.get("/api/test-supabase", async (req, res) => {
    try {
        const response = await fetch(
            `${supabaseUrl}/rest/v1/family_members?select=id&limit=1`,
            {
                headers: {
                    apikey: supabaseSecretKey,
                    Authorization: `Bearer ${supabaseSecretKey}`
                }
            }
        );

        if (!response.ok) {
    const errorDetails = await response.text();
    throw new Error(`Supabase returned status ${response.status}: ${errorDetails}`);
}
        res.json({
            success: true,
            message: "Supabase connection successful!"
        });

    } catch (error) {
        console.error("Supabase connection error:", error.message);

        res.status(500).json({
            success: false,
            message: "Could not connect to Supabase."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Medicine Reminder server running on port ${PORT}`);
});
