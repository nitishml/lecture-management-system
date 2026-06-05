// Returns a middleware that allows only the specified roles.
// Usage: router.get("/...", authenticateToken, requireRoles("STAFF"), controller)
// Usage: router.get("/...", authenticateToken, requireRoles("STAFF", "TEACHER"), controller)

function requireRoles(...roles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden: insufficient role" });
        }

        next();
    };
}

module.exports = { requireRoles };