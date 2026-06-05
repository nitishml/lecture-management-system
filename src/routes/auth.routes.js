const { Router } = require("express");
const { body, validationResult } = require("express-validator");
const { login } = require("../controllers/auth.controller");

const router = Router();

// ─── Validation Rules ─────────────────────────────────────────────────────────

const loginValidation = [
    body("mobile")
        .trim()
        .notEmpty().withMessage("Mobile is required")
        .isMobilePhone().withMessage("Invalid mobile number"),
    body("password")
        .notEmpty().withMessage("Password is required"),
];

// ─── Validation Error Handler ─────────────────────────────────────────────────

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// POST /api/auth/login
router.post("/login", loginValidation, handleValidation, login);

module.exports = router;