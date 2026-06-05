const { getDb } = require("../config/database");
const {
    getAllLectures,
    getLecturesByCourse,
    getLecturesByUnit,
    getLecturesByChapter,
    getLecturesByTeacher,
    getLectureById,
    createLecture,
} = require("../models/lecture.model");

function getAll(req, res) {
    try {
        const lectures = getAllLectures(getDb());
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getAll]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getOne(req, res) {
    try {
        const lecture = getLectureById(getDb(), req.params.id);
        if (!lecture) return res.status(404).json({ message: "Lecture not found" });
        return res.status(200).json(lecture);
    } catch (err) {
        console.error("[lecture.getOne]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getCourseLectures(req, res) {
    try {
        const lectures = getLecturesByCourse(getDb(), req.params.id);
        if (!lectures) return res.status(404).json({ message: "Lectures not found for this course" });
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getCourse]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getUnitLectures(req, res) {
    try {
        const lectures = getLecturesByUnit(getDb(), req.params.id);
        if (!lectures) return res.status(404).json({ message: "Lectures not found for this unit" });
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getUnit]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getChapterLectures(req, res) {
    try {
        const lectures = getLecturesByChapter(getDb(), req.params.id);
        if (!lectures) return res.status(404).json({ message: "Lectures not found for this chapter" });
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getChapter]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getTeacherLectures(req, res) {
    try {
        const lectures = getLecturesByTeacher(getDb(), req.params.id);
        if (!lectures) return res.status(404).json({ message: "Lectures not found for this teacher" });
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getTeacher]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getSelfLectures(req, res) {
    try {
        const user = req.user
        const lectures = getLecturesByTeacher(getDb(), user.id);
        if (!lectures) return res.status(404).json({ message: "Self Lectures not found for this teacher" });
        return res.status(200).json(lectures);
    } catch (err) {
        console.error("[lecture.getSelf]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function create(req, res) {
    try {
        const { date, time, studentCount, courseId, unitId, chapterId } = req.body;
        // get logged in user's id
        const user = req.user
        const id = createLecture(getDb(), { date, time, studentCount, courseId, unitId, chapterId, teacherId: user.userId });
        return res.status(201).json({ id, date, time, studentCount, courseId, unitId, chapterId, teacherId: user.userId });
    } catch (err) {
        console.error("[lecture.create]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


module.exports = { getAll, getOne, getCourseLectures, getUnitLectures, getChapterLectures, getTeacherLectures, getSelfLectures, create };