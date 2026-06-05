const { getDb } = require("../config/database");
const {
    getAllUnits,
    getUnitsByCourse,
    getUnitById,
    createUnit,
    updateUnit,
    deleteUnit,
} = require("../models/unit.model");
const { getCourseById } = require("../models/course.model");

function getAll(req, res) {
    try {
        // Optional filter: GET /api/units?courseId=1
        const { courseId } = req.query;
        const units = courseId
            ? getUnitsByCourse(getDb(), courseId)
            : getAllUnits(getDb());
        return res.status(200).json(units);
    } catch (err) {
        console.error("[unit.getAll]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getOne(req, res) {
    try {
        const unit = getUnitById(getDb(), req.params.id);
        if (!unit) return res.status(404).json({ message: "Unit not found" });
        return res.status(200).json(unit);
    } catch (err) {
        console.error("[unit.getOne]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


function create(req, res) {
    try {
        const { title, courseId, displayOrder } = req.body;

        // Verify parent course exists before inserting
        const course = getCourseById(getDb(), courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const id = createUnit(getDb(), { title, courseId, displayOrder });
        return res.status(201).json({ id, title, courseId, displayOrder });
    } catch (err) {
        console.error("[unit.create]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function update(req, res) {
    try {
        const { title, courseId, displayOrder } = req.body;

        // Verify new parent course exists if courseId is being changed
        const course = getCourseById(getDb(), courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const changes = updateUnit(getDb(), req.params.id, { title, courseId, displayOrder });
        if (!changes) return res.status(404).json({ message: "Unit not found" });
        return res.status(200).json({ message: "Unit updated" });
    } catch (err) {
        console.error("[unit.update]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function remove(req, res) {
    try {
        const changes = deleteUnit(getDb(), req.params.id);
        if (!changes) return res.status(404).json({ message: "Unit not found" });
        return res.status(200).json({ message: "Unit deleted" });
    } catch (err) {
        console.error("[unit.remove]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { getAll, getOne, create, update, remove };