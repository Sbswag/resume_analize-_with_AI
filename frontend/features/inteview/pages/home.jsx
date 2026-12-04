import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useInterview } from "../hooks/interview.usecontext";
import { useAuth } from "../../auths/hooks/useauth";
import "./css/Home.css";

const Home = () => {
  const navigate = useNavigate();
  const { user, handlelogout } = useAuth();
  const { loading, generateReport, getReports, reports } = useInterview();

  const [selfDescription, setSelfDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [formError, setFormError] = useState("");
  const [loadingStep, setLoadingStep] = useState("Analyzing resume & job description...");

  const resumeInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      getReports().catch(() => {});
    }
  }, [user, getReports]);

  useEffect(() => {
    if (!loading) return;
    const steps = [
      "Parsing resume content...",
      "Matching candidate profile with job requirements...",
      "Generating technical questions with intentions & answers...",
      "Drafting behavioral questions (STAR format)...",
      "Building customized 7-day preparation roadmap...",
      "Finalizing comprehensive interview report...",
    ];
    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex = (stepIndex + 1) % steps.length;
      setLoadingStep(steps[stepIndex]);
    }, 2800);

    return () => clearInterval(interval);
  }, [loading]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
        setFormError("Please upload a valid PDF file.");
        setSelectedFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormError("File size exceeds 5MB limit.");
        setSelectedFile(null);
        return;
      }
      setFormError("");
      setSelectedFile(file);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!user) {
      setFormError("Please log in first to generate an interview report.");
      navigate("/login");
      return;
    }

    if (!selectedFile) {
      setFormError("Please select a resume PDF file to upload.");
      return;
    }

    if (!jobDescription.trim()) {
      setFormError("Please provide the target job description.");
      return;
    }

    try {
      const report = await generateReport({
        resumeFile: selectedFile,
        selfDescription: selfDescription.trim(),
        jobDescription: jobDescription.trim(),
      });

      if (report && (report._id || report.id)) {
        const id = report._id || report.id;
        navigate(`/interview/${id}`, { state: { report } });
      } else {
        setFormError("Report was generated but ID was missing. Please check your reports.");
      }
    } catch (err) {
      setFormError(err.message || "Failed to generate report. Please try again.");
    }
  };

  return (
    <div className="home-page-wrapper">
      {/* Top Navigation */}
      <header className="home-navbar">
        <div className="nav-brand">
          <span className="brand-logo">SB</span>
          <span className="brand-name">AI Interview Prep</span>
        </div>
        <div className="nav-actions">
          {user ? (
            <div className="user-profile-bar">
              <span className="user-greeting">
                Hello, <strong>{user.username || user.email}</strong>
              </span>
              <button
                type="button"
                className="logout-nav-btn"
                onClick={handlelogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="nav-auth-link">
                Login
              </Link>
              <Link to="/register" className="nav-auth-btn">
                Register
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="home">
        <form className="home-container" onSubmit={handleSubmit}>
          {/* Left Section - Candidate Info */}
          <div className="left">
            <div className="card-header">
              <h2>Candidate Profile</h2>
              <p className="card-subtitle">
                Upload your resume and brief summary
              </p>
            </div>

            <div className="input-group">
              <label htmlFor="resume">
                Resume PDF <span className="required-star">*</span>
              </label>

              <div
                className={`file-dropzone ${selectedFile ? "has-file" : ""}`}
                onClick={() => resumeInputRef.current?.click()}
              >
                <input
                  ref={resumeInputRef}
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
                <div className="dropzone-content">
                  <span className="dropzone-icon">📄</span>
                  {selectedFile ? (
                    <div className="file-info-badge">
                      <strong className="file-name">{selectedFile.name}</strong>
                      <span className="file-size">
                        ({(selectedFile.size / 1024).toFixed(1)} KB)
                      </span>
                    </div>
                  ) : (
                    <div>
                      <p className="dropzone-title">Click to upload resume</p>
                      <span className="dropzone-hint">PDF format up to 5MB</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="selfDescription">
                Self Description / Summary{" "}
                <span className="optional-tag">(Optional)</span>
              </label>
              <textarea
                name="selfDescription"
                id="selfDescription"
                placeholder="E.g., 3+ years experience building React and Node.js microservices, passionate about clean architecture and API performance..."
                value={selfDescription}
                onChange={(event) => setSelfDescription(event.target.value)}
              />
            </div>

            {formError && <div className="form-error-banner">{formError}</div>}

            <button
              className="analyze-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <div className="btn-loading-content">
                  <span className="btn-spinner"></span>
                  <span>Generating Interview Kit...</span>
                </div>
              ) : (
                "Generate Interview Preparation Report"
              )}
            </button>

            {loading && (
              <div className="loading-status-ticker">
                <span className="ticker-dot"></span>
                <span className="ticker-text">{loadingStep}</span>
              </div>
            )}
          </div>

          {/* Right Section - Job Description */}
          <div className="right">
            <div className="card-header">
              <h2>Target Job Description</h2>
              <p className="card-subtitle">
                Paste the role details & requirements
              </p>
            </div>

            <div className="input-group flex-fill">
              <label htmlFor="jobDescription">
                Job Requirements & Responsibilities{" "}
                <span className="required-star">*</span>
              </label>
              <textarea
                name="jobDescription"
                id="jobDescription"
                placeholder="Paste the complete job description here (e.g. key responsibilities, required technical skills, qualifications, tech stack)..."
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                required
              />
            </div>

            {/* Past Reports Quick Links */}
            {reports && reports.length > 0 && (
              <div className="past-reports-tray">
                <h4 className="past-reports-title">Recent Reports:</h4>
                <div className="past-reports-chips">
                  {reports.slice(0, 3).map((r) => (
                    <button
                      key={r._id || r.id}
                      type="button"
                      className="past-report-chip"
                      onClick={() => navigate(`/interview/${r._id || r.id}`)}
                    >
                      <span>{r.title || "Interview Report"}</span>
                      <strong className="chip-score">{r.matchScore || 75}%</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </form>
      </main>
    </div>
  );
};

export default Home;
