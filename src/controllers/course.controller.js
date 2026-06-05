const { getDb } = require("../config/database");
const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
} = require("../models/course.model");

function getAll(req, res) {
    try {
        const courses = getAllCourses(getDb());
        return res.status(200).json(courses);
    } catch (err) {
        console.error("[course.getAll]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getOne(req, res) {
    try {
        const course = getCourseById(getDb(), req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });
        return res.status(200).json(course);
    } catch (err) {
        console.error("[course.getOne]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function create(req, res) {
    try {
        const { title, domain } = req.body;
        const id = createCourse(getDb(), { title, domain });
        return res.status(201).json({ id, title, domain });
    } catch (err) {
        console.error("[course.create]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function update(req, res) {
    try {
        const { title, domain } = req.body;
        const changes = updateCourse(getDb(), req.params.id, { title, domain });
        if (!changes) return res.status(404).json({ message: "Course not found" });
        return res.status(200).json({ message: "Course updated" });
    } catch (err) {
        console.error("[course.update]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function remove(req, res) {
    try {
        const changes = deleteCourse(getDb(), req.params.id);
        if (!changes) return res.status(404).json({ message: "Course not found" });
        return res.status(200).json({ message: "Course deleted" });
    } catch (err) {
        console.error("[course.remove]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { getAll, getOne, create, update, remove };