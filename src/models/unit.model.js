// ─── Migration ────────────────────────────────────────────────────────────────

function runUnitMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS unit (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      title         TEXT    NOT NULL,
      display_order INTEGER NOT NULL,
      course_id     INTEGER NOT NULL REFERENCES course(id) ON DELETE CASCADE,
      created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllUnits(db) {
    return db.prepare("SELECT * FROM unit ORDER BY course_id, display_order ASC").all();
}

function getUnitsByCourse(db, courseId) {
    return db
        .prepare("SELECT * FROM unit WHERE course_id = ? ORDER BY display_order ASC")
        .all(courseId);
}

function getUnitById(db, id) {
    return db.prepare("SELECT * FROM unit WHERE id = ?").get(id);
}

function createUnit(db, { title, courseId, displayOrder }) {
    const result = db
        .prepare("INSERT INTO unit (title, course_id, display_order) VALUES (@title, @courseId, @displayOrder)")
        .run({ title, courseId, displayOrder });
    return result.lastInsertRowid;
}

function updateUnit(db, id, { title, courseId, displayOrder }) {
    const result = db
        .prepare(`
      UPDATE unit
      SET title         = @title,
          course_id     = @courseId,
          display_order  = @displayOrder,
          updated_at    = datetime('now')
      WHERE id = @id
    `)
        .run({ id, title, courseId, displayOrder });
    return result.changes;
}

function deleteUnit(db, id) {
    const result = db.prepare("DELETE FROM unit WHERE id = ?").run(id);
    return result.changes;
}

module.exports = {
    runUnitMigration,
    getAllUnits,
    getUnitsByCourse,
    getUnitById,
    createUnit,
    updateUnit,
    deleteUnit,
};