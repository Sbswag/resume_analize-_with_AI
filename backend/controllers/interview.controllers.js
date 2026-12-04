const { PDFParse } = require("pdf-parse");
const interviewService = require("../services/ai.service");
const InterviewReportModel = require("../models/interviewreport.model");

async function generaterReportController(req, res) {
    const resumeFile = req.file;
    try {
        if (!resumeFile) {
            return res.status(400).json({
                success: false,
                message: "Resume file (.pdf) is required"
            });
        }

        const { selfDescription = "", jobDescription } = req.body;
        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Job description is required"
            });
        }

        let resumeContent = "";
        try {
            const pdfParser = new PDFParse({ data: resumeFile.buffer });
            const parsedResume = await pdfParser.getText();
            resumeContent = parsedResume.text || "";
            await pdfParser.destroy();
        } catch (pdfErr) {
            console.warn("PDF extraction warning, attempting text fallback:", pdfErr.message);
            resumeContent = resumeFile.buffer.toString("utf-8");
        }

        if (!resumeContent.trim()) {
            resumeContent = "Resume file uploaded (plain text content was empty or unreadable).";
        }

        const interViewReportByAi = await interviewService.generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription
        });

        const userId = req.user?.id || req.user?._id;

        const interviewReport = await InterviewReportModel.create({
            user: userId,
            resume: resumeContent,
            selfDescription,
            jobDescription,
            title: interViewReportByAi.title || "Interview Report",
            matchScore: interViewReportByAi.matchScore ?? 75,
            technicalInterviewQuestions: interViewReportByAi.technicalInterviewQuestions || [],
            behavioralInterviewQuestions: interViewReportByAi.behavioralInterviewQuestions || [],
            skillGap: interViewReportByAi.skillGap || [],
            preparationPlan: interViewReportByAi.preparationPlan || []
        });

        return res.status(201).json({
            success: true,
            message: "Interview report generated successfully",
            report: interviewReport,
            interviewReport
        });
    } catch (error) {
        console.error("Generate report controller error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
}

async function reportsendController(req, res) {
    try {
        const { interviewId } = req.params;
        const userId = req.user?.id || req.user?._id;

        const report = await InterviewReportModel.findOne({ _id: interviewId, user: userId });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Interview report not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Report found successfully",
            report,
            interviewReport: report
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid interview report ID"
            });
        }
        console.error("Get report error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

async function getAllReportsController(req, res) {
    try {
        const userId = req.user?.id || req.user?._id;
        const reports = await InterviewReportModel.find({ user: userId })
            .sort({ createdAt: -1 })
            .select("title matchScore createdAt jobDescription");

        return res.status(200).json({
            success: true,
            message: "Reports fetched successfully",
            reports
        });
    } catch (error) {
        console.error("Get all reports error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

module.exports = {
    generaterReportController,
    reportsendController,
    getAllReportsController
};