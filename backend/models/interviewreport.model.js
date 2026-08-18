const mongoose = require("mongoose");

const technicalInterviewQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    intention: {
        type: String,
        required: true
    },
    answer: {
        type: String,
        required: true
    }
}, { _id: false });

const behavioralInterviewQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    intention: {
        type: String,
        required: true
    },
    answer: {
        type: String,
        required: true
    }
}, { _id: false });

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: true
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium",
        required: true
    }
}, { _id: false });

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: true
    },
    focus: {
        type: String,
        required: true
    },
    tasks: [{
        type: String,
        required: true
    }]
}, { _id: false });

const interviewReportSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    resume: {
        type: String,
        required: true
    },

    selfDescription: {
        type: String,
        default: ""
    },

    jobDescription: {
        type: String,
        required: true
    },

    title: {
        type: String,
        default: "Interview Preparation Report"
    },

    matchScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 75
    },

    technicalInterviewQuestions: [
        technicalInterviewQuestionSchema
    ],

    behavioralInterviewQuestions: [
        behavioralInterviewQuestionSchema
    ],

    skillGap: [
        skillGapSchema
    ],

    preparationPlan: [
        preparationPlanSchema
    ]
}, {
    timestamps: true
});

const InterviewReportModel = mongoose.model(
    "InterviewReport",
    interviewReportSchema
);

module.exports = InterviewReportModel;