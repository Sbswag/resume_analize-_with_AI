import { useCallback, useContext, useState } from "react";
import {
  uploadreport,
  getreportById as fetchReportApi,
  getAllReports as fetchAllReportsApi,
} from "../services/interview.api";
import { InterviewContext } from "../interview.context.value";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const {
    report,
    setReport,
    reports,
    setReports,
    loading,
    setLoading,
  } = context;

  const [error, setError] = useState(null);

  const generateReport = useCallback(async ({ resumeFile, jobDescription, selfDescription }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await uploadreport({
        resumeFile,
        jobDescription,
        selfDescription,
      });

      const generated = response.report || response.interviewReport;
      if (generated) {
        setReport(generated);
      }
      return generated;
    } catch (err) {
      const msg = err.message || "Failed to generate interview report";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setLoading, setReport]);

  const getReportById = useCallback(async (interviewId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchReportApi(interviewId);
      const fetched = response.report || response.interviewReport;
      if (fetched) {
        setReport(fetched);
      }
      return fetched;
    } catch (err) {
      const msg = err.message || "Failed to retrieve report";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setLoading, setReport]);

  const getReports = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchAllReportsApi();
      if (response?.reports) {
        setReports(response.reports);
      }
      return response?.reports || [];
    } catch (err) {
      console.error("Failed to fetch reports:", err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [setLoading, setReports]);

  return {
    report,
    setReport,
    reports,
    setReports,
    loading,
    error,
    setError,
    generateReport,
    getReportById,
    getReports,
  };
};