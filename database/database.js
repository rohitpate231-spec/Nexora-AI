
/* =====================================
   NEXORA AI - DATABASE ENGINE
   ===================================== */

const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : false
});

// Initialize database tables
async function initializeDatabase() {

    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL is missing");
    }

    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id BIGSERIAL PRIMARY KEY,
            username VARCHAR(100),
            email VARCHAR(255) UNIQUE,
            created_at TIMESTAMPTZ DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS chat_history (
            id BIGSERIAL PRIMARY KEY,
            user_id BIGINT REFERENCES users(id),
            role VARCHAR(20) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMPTZ DEFAULT NOW()
        );
    `);

    console.log("Nexora AI Database Initialized");
}

module.exports = {
    pool,
    initializeDatabase
};
