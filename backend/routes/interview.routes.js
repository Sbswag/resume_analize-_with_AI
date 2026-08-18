const { Router } = require("express");
const controller = require("../controllers/interview.controllers.js");
const authMiddleware = require("../middlewares/auth.middleware.js");
const upload = require("../middlewares/file.middleware.js");

const interviewRouter = Router();

// Generate interview report
interviewRouter.post(
    "/interview",
    authMiddleware.authusers,
    upload.single("resume"),
    controller.generaterReportController
);

// Get single report by ID
interviewRouter.get(
    "/report/:interviewId",
    authMiddleware.authusers,
    controller.reportsendController
);

// Route alias for interview details
interviewRouter.get(
    "/interview/:interviewId",
    authMiddleware.authusers,
    controller.reportsendController
);

// Get all reports for current user
interviewRouter.get(
    "/reports",
    authMiddleware.authusers,
    controller.getAllReportsController
);

module.exports = interviewRouter;