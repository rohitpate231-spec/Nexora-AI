
/* =====================================
   NEXORA AI - INTEGRATED SERVER
   ===================================== */

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const {
    pool,
    initializeDatabase
} = require("../database/database");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Home route
app.get("/", (req, res) => {
    res.json({
        name: "Nexora AI",
        status: "Online",
        version: "1.0.0"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        server: "running",
        database: process.env.DATABASE_URL
            ? "configured"
            : "not configured"
    });
});

// Chat route
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                success: false,
                error: "Valid message required"
            });
        }

        if (message.length > 10000) {
            return res.status(413).json({
                success: false,
                error: "Message is too long"
            });
        }

        res.json({
            success: true,
            received: message,
            message: "Message received by Nexora AI."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: "Server error"
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;

async function startServer() {

    if (process.env.DATABASE_URL) {
        try {
            await initializeDatabase();
            console.log("Database connected successfully");
        } catch (error) {
            console.error("Database connection failed:", error.message);
        }
    } else {
        console.log("Database is not configured yet.");
    }

    app.listen(PORT, () => {
        console.log(`Nexora AI running on port ${PORT}`);
    });
}

startServer();
