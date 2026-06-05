// ─── Migration ────────────────────────────────────────────────────────────────

function runChapterMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS chapter (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      title       TEXT    NOT NULL,
      unit_id     INTEGER NOT NULL REFERENCES unit(id) ON DELETE CASCADE,
      created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllChapters(db) {
    return db.prepare("SELECT * FROM chapter ORDER BY unit_id, created_at DESC").all();
}

function getChaptersByUnit(db, unitId) {
    return db
        .prepare("SELECT * FROM chapter WHERE unit_id = ? ORDER BY created_at DESC")
        .all(unitId);
}

function getChapterById(db, id) {
    return db.prepare("SELECT * FROM chapter WHERE id = ?").get(id);
}

function createChapter(db, { title, unitId }) {
    const result = db
        .prepare("INSERT INTO chapter (title, unit_id) VALUES (@title, @unitId)")
        .run({ title, unitId });
    return result.lastInsertRowid;
}

function updateChapter(db, id, { title, unitId }) {
    const result = db
        .prepare(`
      UPDATE chapter
      SET title      = @title,
          unit_id    = @unitId,
          updated_at = datetime('now')
      WHERE id = @id
    `)
        .run({ id, title, unitId });
    return result.changes;
}

function deleteChapter(db, id) {
    const result = db.prepare("DELETE FROM chapter WHERE id = ?").run(id);
    return result.changes;
}

module.exports = {
    runChapterMigration,
    getAllChapters,
    getChaptersByUnit,
    getChapterById,
    createChapter,
    updateChapter,
    deleteChapter,
};