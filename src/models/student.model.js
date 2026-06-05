// ─── Migration ────────────────────────────────────────────────────────────────

function runStudentMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS student (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      usn         TEXT    NOT NULL UNIQUE,
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllStudents(db) {
    return db.prepare("SELECT * FROM student ORDER BY name ASC").all();
}

function getStudentById(db, id) {
    return db.prepare("SELECT * FROM student WHERE id = ?").get(id);
}

function createStudent(db, { name, usn }) {
    const result = db
        .prepare("INSERT INTO student (name, usn) VALUES (@name, @usn)")
        .run({ name, usn });
    return result.lastInsertRowid;
}

function updateStudent(db, id, { name, usn }) {
    const result = db
        .prepare(`
      UPDATE student
      SET name       = @name,
          usn     = @usn,
          updated_at = datetime('now')
      WHERE id = @id
    `)
        .run({ id, name, usn });
    return result.changes;
}

function deleteStudent(db, id) {
    const result = db.prepare("DELETE FROM student WHERE id = ?").run(id);
    return result.changes;
}

module.exports = {
    runStudentMigration,
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
};