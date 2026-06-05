// ─── Migration ────────────────────────────────────────────────────────────────

function runLectureMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS lecture (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      date           TEXT    NOT NULL,
      time           TEXT    NOT NULL,
      student_count  INTEGER NOT NULL,
      teacher_id     INTEGER NOT NULL REFERENCES user(id),
      course_id      INTEGER NOT NULL REFERENCES course(id),
      unit_id        INTEGER NOT NULL REFERENCES unit(id),
      chapter_id     INTEGER NOT NULL REFERENCES chapter(id),
      created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at     TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllLectures(db) {
    return db.prepare("SELECT * FROM lecture ORDER BY id DESC").all();
}

function getLecturesByCourse(db, courseId) {
    return db
        .prepare("SELECT * FROM lecture WHERE course_id = ? ORDER BY id DESC")
        .all(courseId);
}

function getLecturesByUnit(db, courseId) {
    return db
        .prepare("SELECT * FROM lecture WHERE unit_id = ? ORDER BY id DESC")
        .all(courseId);
}

function getLecturesByChapter(db, courseId) {
    return db
        .prepare("SELECT * FROM lecture WHERE chapter_id = ? ORDER BY id DESC")
        .all(courseId);
}

// staff and teacher
function getLecturesByTeacher(db, courseId) {
    return db
        .prepare("SELECT * FROM lecture WHERE teacher_id = ? ORDER BY id DESC")
        .all(courseId);
}

function getLectureById(db, id) {
    return db.prepare(" SELECT l.date, l.time, u.name as teacher, c.title as course, un.title as unit, ch.title as chapter FROM lecture l INNER JOIN user u ON l.teacher_id = u.id INNER JOIN course c ON l.course_id = c.id INNER JOIN unit un ON l.unit_id = un.id INNER JOIN chapter ch ON l.chapter_id = ch.id WHERE l.id = ?").get(id);
}

function createLecture(db, { date, time, studentCount, teacherId, courseId, unitId, chapterId }) {
    const result = db
        .prepare("INSERT INTO lecture (date, time, student_count, teacher_id, course_id, unit_id, chapter_id) VALUES (@date, @time, @studentCount, @teacherId, @courseId, @unitId, @chapterId)")
        .run({ date, time, studentCount, teacherId, courseId, unitId, chapterId });
    return result.lastInsertRowid;
}

module.exports = {
    runLectureMigration,
    getAllLectures,
    getLecturesByCourse,
    getLecturesByUnit,
    getLecturesByChapter,
    getLecturesByTeacher,
    getLectureById,
    createLecture,
};