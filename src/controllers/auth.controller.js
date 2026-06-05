const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../config/database");
const { findUserByMobile } = require("../models/user.model");

async function login(req, res) {
    const { mobile, password } = req.body;

    try {
        const db = getDb();
        const user = findUserByMobile(db, mobile);

        // Use the same error message for both "user not found" and "wrong password"
        // to avoid leaking which mobile numbers are registered
        if (!user) {
            return res.status(401).json({ message: "Invalid mobile or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid mobile or password" });
        }

        const payload = { userId: user.id, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
        });

        return res.status(200).json({
            token,
            userId: user.id,
            role: user.role,
        });
    } catch (err) {
        console.error("[login]", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { login };