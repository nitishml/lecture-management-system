// ─── Migration ────────────────────────────────────────────────────────────────

function runChapterMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS chapter (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      title         TEXT    NOT NULL,
      display_order INTEGER NOT NULL,
      unit_id       INTEGER NOT NULL REFERENCES unit(id) ON DELETE CASCADE,
      created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllChapters(db) {
    return db.prepare("SELECT * FROM chapter ORDER BY unit_id, display_order ASC").all();
}

function getChaptersByUnit(db, unitId) {
    return db
        .prepare("SELECT * FROM chapter WHERE unit_id = ? ORDER BY display_order ASC")
        .all(unitId);
}

function getChapterById(db, id) {
    return db.prepare("SELECT * FROM chapter WHERE id = ?").get(id);
}

function createChapter(db, { title, unitId, displayOrder }) {
    const result = db
        .prepare("INSERT INTO chapter (title, unit_id, display_order) VALUES (@title, @unitId, @displayOrder)")
        .run({ title, unitId, displayOrder });
    return result.lastInsertRowid;
}

function updateChapter(db, id, { title, unitId, displayOrder }) {
    const result = db
        .prepare(`
      UPDATE chapter
      SET title          = @title,
          unit_id        = @unitId,
          display_order  = @displayOrder,
          updated_at     = datetime('now')
      WHERE id = @id
    `)
        .run({ id, title, unitId, displayOrder });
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