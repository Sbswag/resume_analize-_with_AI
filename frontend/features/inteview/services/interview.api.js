import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

/**
 * Upload resume and job description to generate interview report
 */
export async function uploadreport({ resumeFile, selfDescription, jobDescription }) {
  const formData = new FormData();
  if (resumeFile) {
    formData.append("resume", resumeFile);
  }
  if (selfDescription) {
    formData.append("selfDescription", selfDescription);
  }
  if (jobDescription) {
    formData.append("jobDescription", jobDescription);
  }

  try {
    const response = await api.post("/interview", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (err) {
    const msg =
      err.response?.data?.message ||
      err.message ||
      "Failed to generate interview report";
    console.error("Upload report API error:", msg);
    throw new Error(msg, { cause: err });
  }
}

/**
 * Get interview report by ID
 */
export async function getreportById(interviewId) {
  try {
    const response = await api.get(`/report/${interviewId}`);
    return response.data;
  } catch (err) {
    // Also try /api/report/:id if fallback needed
    try {
      const fallback = await api.get(`/api/report/${interviewId}`);
      return fallback.data;
    } catch {
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch report from server";
      console.error("Get report by ID error:", msg);
      throw new Error(msg, { cause: err });
    }
  }
}

/**
 * Get all interview reports for the current user
 */
export async function getAllReports() {
  try {
    const response = await api.get("/reports");
    return response.data;
  } catch {
    try {
      const fallback = await api.get("/api/reports");
      return fallback.data;
    } catch (fallbackErr) {
      console.error("Get all reports error:", fallbackErr);
      return { success: false, reports: [] };
    }
  }
}

export default api;