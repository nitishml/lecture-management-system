// ─── Migration ────────────────────────────────────────────────────────────────

function runAttendanceMigration(db) {
    db.exec(`
    CREATE TABLE IF NOT EXISTS attendance (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      lecture_id    INTEGER NOT NULL REFERENCES lecture(id),
      student_id    INTEGER NOT NULL REFERENCES student(id),
      is_absent     INTEGER NOT NULL,
      created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `); // 0 - absent, 1 - present
}

// ─── Queries ──────────────────────────────────────────────────────────────────

function getAllAttendances(db) {
    return db.prepare("SELECT * FROM attendance ORDER BY id DESC").all();
}

function getStudentList(db) {
    return db.prepare("SELECT * FROM student ORDER BY usn ASC").all();
}

function getAttendancesByLecture(db, lectureId) {
    return db
        .prepare("SELECT s.name, a.is_absent FROM attendance a INNER JOIN student s ON a.student_id = s.id WHERE lecture_id = ?")
        .all(lectureId);
}

function createBulkAttendances(db, { lectureId, presentStudents, absentStudents }) {
    const stmt = db.prepare(
        "INSERT INTO attendance (lecture_id, student_id, is_absent) VALUES (@lectureId, @studentId, @isAbsent)"
    );

    const insertMany = db.transaction((present, absent) => {
        for (const studentId of present) {
            stmt.run({ lectureId, studentId, isAbsent: 0 });
        }
        for (const studentId of absent) {
            stmt.run({ lectureId, studentId, isAbsent: 1 });
        }
    });

    insertMany(presentStudents, absentStudents);
}

module.exports = {
    runAttendanceMigration,
    getAllAttendances,
    getStudentList,
    getAttendancesByLecture,
    createBulkAttendances,
};