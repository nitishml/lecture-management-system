const { Router } = require("express");
const { body, validationResult } = require("express-validator");
const { authenticateToken } = require("../middleware/auth");
const { requireRoles } = require("../middleware/roles");
const controller = require("../controllers/course.controller");
const { DOMAIN } = require("../models/course.model");

const router = Router();

// ─── Validation ───────────────────────────────────────────────────────────────

const courseBody = [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("domain")
        .isIn(Object.keys(DOMAIN))
        .withMessage(`Domain must be one of: ${Object.keys(DOMAIN).join(", ")}`),
];

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
}

// ─── Routes ───────────────────────────────────────────────────────────────────
//  All course routes are STAFF only

router.get("/", authenticateToken, requireRoles("STAFF"), controller.getAll);
router.get("/:id", authenticateToken, requireRoles("STAFF"), controller.getOne);
router.post("/", authenticateToken, requireRoles("STAFF"), courseBody, handleValidation, controller.create);
router.put("/:id", authenticateToken, requireRoles("STAFF"), courseBody, handleValidation, controller.update);
router.delete("/:id", authenticateToken, requireRoles("STAFF"), controller.remove);

module.exports = router;