const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.API_KEY
});

const interviewReportSchema = z.object({
    title: z
        .string()
        .describe("Short concise role or job title (e.g. Senior Full Stack Engineer)"),

    matchScore: z
        .number()
        .min(0)
        .max(100)
        .describe("Estimated match score percentage (0-100) between the candidate profile and job description"),

    technicalInterviewQuestions: z.array(
        z.object({
            question: z
                .string()
                .describe("Specific, relevant technical interview question"),

            intention: z
                .string()
                .describe("Why the interviewer asks this question and what skills they assess"),

            answer: z
                .string()
                .describe("Comprehensive suggested answer framework and key points the candidate should highlight")
        })
    ).describe("Technical interview questions tailored to the resume and job requirements"),

    behavioralInterviewQuestions: z.array(
        z.object({
            question: z
                .string()
                .describe("Behavioral or situational interview question"),

            intention: z
                .string()
                .describe("Why the interviewer asks this and what soft skill / competency is evaluated"),

            answer: z
                .string()
                .describe("Suggested STAR method response strategy")
        })
    ).describe("Behavioral interview questions tailored to the candidate and role"),

    skillGap: z.array(
        z.object({
            skill: z
                .string()
                .describe("Name of the missing or weaker skill required by the job description"),

            severity: z
                .enum(["low", "medium", "high"])
                .describe("Impact severity of this skill gap on the candidate's hiring chance")
        })
    ).describe("Identified skill gaps between resume and job description"),

    preparationPlan: z.array(
        z.object({
            day: z
                .number()
                .describe("Day number (1 to 7)"),

            focus: z
                .string()
                .describe("Core focus topic for this day"),

            tasks: z
                .array(z.string())
                .describe("Actionable preparation tasks for this day")
        })
    ).describe("Step-by-step 7-day interview preparation roadmap")
});

async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription
}) {
    try {
        const prompt = `
You are an expert technical recruiter and senior interview coach.
Analyze the provided candidate resume, self-description, and target job description to generate a thorough, personalized interview preparation report.

CANDIDATE RESUME:
${resume || "No resume text provided"}

CANDIDATE SELF DESCRIPTION:
${selfDescription || "Not provided"}

TARGET JOB DESCRIPTION:
${jobDescription}

Please generate:
1. A concise job/role title and an objective matchScore (0 to 100).
2. 5-7 targeted Technical Interview Questions with clear interviewer intentions and strong model answers.
3. 3-5 Behavioral / Situational Questions with intentions and STAR-model response guides.
4. Detailed Skill Gaps analysis with severity levels (low, medium, high).
5. A structured, realistic 7-Day Interview Preparation Roadmap with daily focus topics and concrete tasks.
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseJsonSchema: z.toJSONSchema(interviewReportSchema)
            }
        });

        const report = JSON.parse(response.text);
        return report;
    } catch (error) {
        console.error("Interview Report AI Error:", error);
        throw error;
    }
}

module.exports = {
    generateInterviewReport
};
