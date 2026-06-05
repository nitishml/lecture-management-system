const { Router } = require("express");
const { body, query, validationResult } = require("express-validator");
const { authenticateToken } = require("../middleware/auth");
const { requireRoles } = require("../middleware/roles");
const controller = require("../controllers/lecture.controller");

const router = Router();

// ─── Validation ───────────────────────────────────────────────────────────────

const lectureBody = [
    body("date").trim().notEmpty().withMessage("Date is required"),
    body("time").trim().notEmpty().withMessage("Time is required"),
    body("studentCount")
        .isInt({ gt: 0 }).withMessage("studentCount must be a positive integer"),
    body("courseId")
        .notEmpty().withMessage("courseId is required")
        .isInt({ gt: 0 }).withMessage("courseId must be a positive integer"),
    body("unitId")
        .notEmpty().withMessage("unitId is required")
        .isInt({ gt: 0 }).withMessage("unitId must be a positive integer"),
    body("chapterId")
        .notEmpty().withMessage("unitId is required")
        .isInt({ gt: 0 }).withMessage("unitId must be a positive integer")
];

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
}

// ─── Routes ───────────────────────────────────────────────────────────────────
//  all chapter routes are STAFF only

router.get("/", authenticateToken, requireRoles("STAFF"), controller.getAll);
router.get("/:id", authenticateToken, requireRoles("STAFF"), controller.getOne);
router.get("/course/:id", authenticateToken, requireRoles("STAFF"), controller.getCourseLectures);
router.get("/unit/:id", authenticateToken, requireRoles("STAFF"), controller.getUnitLectures);
router.get("/chapter/:id", authenticateToken, requireRoles("STAFF"), controller.getChapterLectures);
router.get("/teacher/:id", authenticateToken, requireRoles("STAFF"), controller.getTeacherLectures);

router.post("/", authenticateToken, requireRoles("TEACHER"), lectureBody, handleValidation, controller.create);

module.exports = router;