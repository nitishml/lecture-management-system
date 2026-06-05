const { getDb } = require("../config/database");
const {
    getAllChapters,
    getChaptersByUnit,
    getChapterById,
    createChapter,
    updateChapter,
    deleteChapter,
} = require("../models/chapter.model");
const { getUnitById } = require("../models/unit.model");

function getAll(req, res) {
    try {
        // Optional filter: GET /api/chapter?unitId=1
        const { unitId } = req.query;
        const chapters = unitId
            ? getChaptersByUnit(getDb(), unitId)
            : getAllChapters(getDb());
        return res.status(200).json(chapters);
    } catch (err) {
        console.error("[chapter.getAll]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function getOne(req, res) {
    try {
        const chapter = getChapterById(getDb(), req.params.id);
        if (!chapter) return res.status(404).json({ message: "Chapter not found" });
        return res.status(200).json(chapter);
    } catch (err) {
        console.error("[chapter.getOne]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function create(req, res) {
    try {
        const { title, courseId, unitId, displayOrder } = req.body;

        // verify parent unit exists before inserting
        const unit = getUnitById(getDb(), unitId);
        if (!unit) return res.status(404).json({ message: "Unit not found" });

        const id = createChapter(getDb(), { title, courseId, unitId, displayOrder });
        return res.status(201).json({ id, title, courseId, unitId, displayOrder });
    } catch (err) {
        console.error("[chapter.create]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function update(req, res) {
    try {
        const { title, courseId, unitId, displayOrder } = req.body;

        // verify parent unit exists before inserting
        const unit = getUnitById(getDb(), unitId);
        if (!unit) return res.status(404).json({ message: "Unit not found" });

        const changes = updateChapter(getDb(), req.params.id, { title, courseId, unitId, displayOrder });
        if (!changes) return res.status(404).json({ message: "Chapter not found" });
        return res.status(200).json({ message: "Chapter updated" });
    } catch (err) {
        console.error("[chapter.update]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

function remove(req, res) {
    try {
        const changes = deleteChapter(getDb(), req.params.id);
        if (!changes) return res.status(404).json({ message: "Chapter not found" });
        return res.status(200).json({ message: "Chapter deleted" });
    } catch (err) {
        console.error("[chapter.remove]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { getAll, getOne, create, update, remove };