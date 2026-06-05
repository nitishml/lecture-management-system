// ─── Constants ────────────────────────────────────────────────────────────────

const ROLES = Object.freeze({
    STAFF: "STAFF",
    TEACHER: "TEACHER",
});

// ─── Migration ────────────────────────────────────────────────────────────────

function runUserMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS user (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      mobile      TEXT    NOT NULL UNIQUE,
      password    TEXT    NOT NULL,
      role        TEXT    NOT NULL CHECK(role IN ('STAFF', 'TEACHER')),
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function findUserByMobile(db, mobile) {
    return db.prepare("SELECT * FROM user WHERE mobile = ?").get(mobile);
}

function findUserById(db, id) {
    return db.prepare("SELECT id, name, mobile, role, created_at FROM user WHERE id = ?").get(id);
}

function createUser(db, { name, mobile, hashedPassword, role }) {
    const stmt = db.prepare(`
    INSERT INTO user (name, mobile, password, role)
    VALUES (@name, @mobile, @password, @role)
  `);
    const result = stmt.run({ name, mobile, password: hashedPassword, role });
    return result.lastInsertRowid;
}

module.exports = { ROLES, runUserMigration, findUserByMobile, findUserById, createUser };