// ─── Constants ────────────────────────────────────────────────────────────────

const DOMAIN = Object.freeze({
    CS: "CS",
    MECH: "MECH",
});

// ─── Migration ────────────────────────────────────────────────────────────────

function runCourseMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS course (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT    NOT NULL,
      domain      TEXT    NOT NULL CHECK(domain IN ('CS', 'MECH')),
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllCourses(db) {
    return db.prepare("SELECT * FROM course ORDER BY id DESC").all();
}

function getCourseById(db, id) {
    return db.prepare("SELECT * FROM course WHERE id = ?").get(id);
}

function createCourse(db, { title, domain }) {
    const result = db
        .prepare("INSERT INTO course (title, domain) VALUES (@title, @domain)")
        .run({ title, domain });
    return result.lastInsertRowid;
}

function updateCourse(db, id, { title, domain }) {
    const result = db
        .prepare(`
      UPDATE course
      SET title      = @title,
          domain     = @domain,
          updated_at = datetime('now')
      WHERE id = @id
    `)
        .run({ id, title, domain });
    return result.changes; // 0 = not found, 1 = updated
}

function deleteCourse(db, id) {
    const result = db.prepare("DELETE FROM course WHERE id = ?").run(id);
    return result.changes;
}

module.exports = {
    DOMAIN,
    runCourseMigration,
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
};