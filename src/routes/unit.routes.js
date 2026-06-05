const { Router } = require("express");
const { body, query, validationResult } = require("express-validator");
const { authenticateToken } = require("../middleware/auth");
const { requireRoles } = require("../middleware/roles");
const controller = require("../controllers/unit.controller");

const router = Router();

// ─── Validation ───────────────────────────────────────────────────────────────

const unitBody = [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("courseId")
        .notEmpty().withMessage("courseId is required")
        .isInt({ gt: 0 }).withMessage("courseId must be a positive integer"),
    body("displayOrder")
        .notEmpty().withMessage("displayOrder is required")
        .isInt({ gt: 0 }).withMessage("displayOrder must be a positive integer"),
];

const filterQuery = [
    query("courseId")
        .optional()
        .isInt({ gt: 0 }).withMessage("courseId must be a positive integer"),
];

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
}

// ─── Routes ───────────────────────────────────────────────────────────────────
//  All unit routes are STAFF only

router.get("/", authenticateToken, requireRoles("STAFF"), filterQuery, handleValidation, controller.getAll);
router.get("/:id", authenticateToken, requireRoles("STAFF"), controller.getOne);
router.post("/", authenticateToken, requireRoles("STAFF"), unitBody, handleValidation, controller.create);
router.put("/:id", authenticateToken, requireRoles("STAFF"), unitBody, handleValidation, controller.update);
router.delete("/:id", authenticateToken, requireRoles("STAFF"), controller.remove);

module.exports = router;