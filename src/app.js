const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require('morgan');

const authRoutes = require("./routes/auth.routes");
const courseRoutes = require("./routes/course.routes");
const unitRoutes = require("./routes/unit.routes");
const chapterRoutes = require("./routes/chapter.routes");
const lectureRoutes = require("./routes/lecture.routes");
const attendanceRoutes = require("./routes/attendance.routes");

const app = express();

// ─── Global Middleware ────────────────────────────────────────────────────────

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))

// ─── Routes ───────────────────────────────────────────────────────────────────

app.use("/api/auth", authRoutes);
app.use("/api/course", courseRoutes);
app.use("/api/unit", unitRoutes);
app.use("/api/chapter", chapterRoutes);
app.use("/api/lecture", lectureRoutes);
app.use("/api/attendance", attendanceRoutes);

// ─── 404 Handler ─────────────────────────────────────────────────────────────

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────

app.use((err, req, res, next) => {
    console.error("[unhandled error]", err);
    res.status(500).json({ message: "Internal server error" });
});

module.exports = app;