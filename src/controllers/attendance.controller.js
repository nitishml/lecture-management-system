const { getDb } = require("../config/database");
const {
    getAllAttendances,
    getStudentList,
    getAttendancesByLecture,
    createBulkAttendances,
} = require("../models/attendance.model");

function getAll(req, res) {
    try {
        const attendances = getAllAttendances(getDb());
        return res.status(200).json(attendances);
    } catch (err) {
        console.error("[attendance.getAll]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getStudents(req, res) {
    try {
        const attendances = getStudentList(getDb());
        return res.status(200).json(attendances);
    } catch (err) {
        console.error("[attendance.studentList]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


function getLectureAttendances(req, res) {
    try {
        const attendances = getAttendancesByLecture(getDb(), req.params.id)
        const presentees = attendances.filter((item) => (item.is_absent == 0))
        const absentees = attendances.filter((item) => (item.is_absent == 1))
        const data = {
            presentStudents: presentees.map((item) => item.name),
            absentStudents: absentees.map((item) => item.name)
        }
        if (!attendances) return res.status(404).json({ message: "Lecture not found" });
        return res.status(200).json(data);
    } catch (err) {
        console.error("[attendances.getLecture]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function createBulk(req, res) {
    try {
        const { lectureId, presentStudents, absentStudents } = req.body;

        const id = createBulkAttendances(getDb(), { lectureId, presentStudents, absentStudents });
        return res.status(201).json({ id, lectureId });
    } catch (err) {
        console.error("[attendances.createBulk]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


module.exports = { getAll, getStudents, getLectureAttendances, createBulk };