const { Router } = require("express");
const { body, query, validationResult } = require("express-validator");
const { authenticateToken } = require("../middleware/auth");
const { requireRoles } = require("../middleware/roles");
const controller = require("../controllers/attendance.controller");

const router = Router();

// ─── Validation ───────────────────────────────────────────────────────────────

const attendanceBody = [
    body("lectureId")
        .notEmpty().withMessage("lectureId is required")
        .isInt({ gt: 0 }).withMessage("lectureId must be a positive integer"),
];



function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
}

// ─── Routes ───────────────────────────────────────────────────────────────────
//  all chapter routes are STAFF only

router.get("/", authenticateToken, requireRoles("STAFF"), handleValidation, controller.getAll);
router.get("/students", authenticateToken, handleValidation, controller.getStudents);
router.get("/lecture/:id", authenticateToken, requireRoles("STAFF"), controller.getLectureAttendances);
router.post("/", authenticateToken, requireRoles("TEACHER"), attendanceBody, handleValidation, controller.createBulk);

module.exports = router;