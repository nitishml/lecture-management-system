const Database = require("better-sqlite3");
const path = require("path");
const { runUserMigration } = require("../models/user.model");
const { runCourseMigration } = require("../models/course.model");
const { runUnitMigration } = require("../models/unit.model");
const { runChapterMigration } = require("../models/chapter.model");
const { runStudentMigration } = require("../models/student.model");
const { runLectureMigration } = require("../models/lecture.model");
const { runAttendanceMigration } = require("../models/attendance.model");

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
    // enforce foreign keys as SQLite disables them by default
    db.pragma("foreign_keys = ON");

    // the order matters here sp child tables must run after their parent
    runUserMigration(db);
    runStudentMigration(db);
    runCourseMigration(db);
    runUnitMigration(db);    // depends on course
    runChapterMigration(db); // depends on unit
    runLectureMigration(db); // depends on 4 tables
    runAttendanceMigration(db); // depends on 2 tables
    console.log("Database initialized at", DB_PATH);
    return db;
}

module.exports = { initDb, getDb };