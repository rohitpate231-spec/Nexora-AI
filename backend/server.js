
/* =====================================
   NEXORA AI - BACKEND SERVER
   ===================================== */

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Server status
app.get("/", (req, res) => {
    res.json({
        name: "Nexora AI",
        status: "Online",
        message: "AI Backend is running"
    });
});

// AI chat endpoint
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Valid message is required"
            });
        }

        res.json({
            success: true,
            message: "Your message received successfully.",
            userMessage: message
        });

    } catch (error) {
        console.error("Chat Error:", error);

        res.status(500).json({
            error: "Internal server error"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Nexora AI Server running on port ${PORT}`);
});
