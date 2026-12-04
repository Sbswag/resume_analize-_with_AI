const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRouter = require("../routes/auth.routes.js");
const interviewRouter = require("../routes/interview.routes.js");

const app = express();

app.use(cors({
    origin: function(origin, callback) {
        // Allow requests with no origin (like mobile apps, curl, postman) or localhost
        if (!origin || origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1")) {
            callback(null, true);
        } else {
            callback(null, true);
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Auth routes (support /auth and /api/auth)
app.use("/auth", authRouter);
app.use("/api/auth", authRouter);

// Interview and report routes (support /api and /)
app.use("/api", interviewRouter);
app.use("/", interviewRouter);

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", uptime: process.uptime() });
});

// Error handler (including multer file size errors)
app.use((err, req, res, _next) => {
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            success: false,
            message: "File size exceeds 5MB limit"
        });
    }
    return res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

module.exports = app;