const Database = require("better-sqlite3");
const path = require("path");
const { runUserMigration } = require("../models/user.model");

const DB_PATH = process.env.DB_PATH || "./database.sqlite";

let db;

function getDb() {
    if (!db) {
        throw new Error("Database not initialized. Call initDb() first.");
    }
    return db;
}

function initDb() {
    db = new Database(path.resolve(DB_PATH));

    // Enable WAL mode for better concurrent read performance
    db.pragma("journal_mode = WAL");
    // Enforce foreign keys — SQLite disables them by default
    db.pragma("foreign_keys = ON");

    runUserMigration(db);

    console.log("Database initialized at", DB_PATH);
    return db;
}

module.exports = { initDb, getDb };