import { useEffect, useState } from "react";

const RESUME_HISTORY_KEY = "interviewforge_resume_history_v1";

const ROLE_KEYWORDS = {
  "Java Developer": [
    "java",
    "oop",
    "collections",
    "hashmap",
    "multithreading",
    "exception",
    "sql",
    "mysql",
    "jdbc",
    "git",
  ],
  "Java + Spring Boot Developer": [
    "java",
    "spring boot",
    "spring mvc",
    "rest api",
    "hibernate",
    "jpa",
    "mysql",
    "maven",
    "jwt",
    "git",
  ],
  "Full-Stack Web Developer": [
    "react",
    "javascript",
    "html",
    "css",
    "java",
    "spring boot",
    "rest api",
    "mysql",
    "git",
    "responsive",
  ],
  "Frontend React Engineer": [
    "react",
    "javascript",
    "html",
    "css",
    "tailwind",
    "bootstrap",
    "hooks",
    "state",
    "responsive",
    "git",
  ],
  "SQL & Database Developer": [
    "sql",
    "mysql",
    "joins",
    "indexing",
    "normalization",
    "acid",
    "stored procedures",
    "transactions",
    "query optimization",
  ],
  "DSA & Problem Solving": [
    "data structures",
    "algorithms",
    "binary search",
    "recursion",
    "arrays",
    "linked list",
    "trees",
    "time complexity",
    "space complexity",
  ],
};

const ROLES = Object.keys(ROLE_KEYWORDS);

function readStoredAnalyses() {
  try {
    const raw = localStorage.getItem(RESUME_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function ResumeAnalyzer({
  selectedRole = "Java Developer",
  onRoleChange,
  onBack,
}) {
  const [localRole, setLocalRole] = useState(selectedRole);
  const activeRole = onRoleChange ? selectedRole : localRole;

  const [resumeText, setResumeText] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [recentAnalyses, setRecentAnalyses] = useState(readStoredAnalyses);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(RESUME_HISTORY_KEY, JSON.stringify(recentAnalyses));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentAnalyses]);

  const handleRoleSelect = (role) => {
    if (onRoleChange) {
      onRoleChange(role);
    } else {
      setLocalRole(role);
    }
    setAnalysis(null);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploadedFileName(file.name);

    const lowerName = file.name.toLowerCase();
    const isPlainText =
      file.type.startsWith("text/") ||
      lowerName.endsWith(".txt") ||
      lowerName.endsWith(".md") ||
      lowerName.endsWith(".json") ||
      lowerName.endsWith(".csv");

    if (!isPlainText) {
      setError(
        "Direct text extraction supports .txt, .md, .csv, or .json files. For PDF/DOCX, copy-paste the text below."
      );
      return;
    }

    try {
      const content = await file.text();
      setResumeText(content);
    } catch {
      setError("Could not read the selected file. Please paste your resume text below.");
    }
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    const cleaned = resumeText.trim();
    if (!cleaned) {
      setError("Please upload a resume file or paste your resume content first.");
      return;
    }

    setError("");
    const lower = cleaned.toLowerCase();
    const keywords = ROLE_KEYWORDS[activeRole] || ROLE_KEYWORDS["Java Developer"];

    const matched = keywords.filter((kw) => lower.includes(kw));
    const missing = keywords.filter((kw) => !lower.includes(kw));

    const keywordRatio = matched.length / keywords.length;
    const lengthBonus = cleaned.length > 220 ? 10 : cleaned.length > 100 ? 5 : 0;
    const atsScore = Math.min(
      96,
      Math.max(35, Math.round(keywordRatio * 86 + lengthBonus))
    );

    const resultObj = {
      id: Date.now(),
      role: activeRole,
      fileName: uploadedFileName || "Pasted Text",
      atsScore,
      matched,
      missing,
      date: new Date().toLocaleDateString(),
      tips:
        missing.length > 0
          ? `Add practical project bullets covering ${missing
              .slice(0, 3)
              .join(", ")} and mention measurable outcomes.`
          : "Strong keyword coverage for this role! Quantify your project results with numbers or latency/efficiency gains.",
    };

    setAnalysis(resultObj);
    setRecentAnalyses((prev) => [resultObj, ...prev.slice(0, 4)]);
  };

  const handleReset = () => {
    setAnalysis(null);
    setError("");
  };

  return (
    <div className="page-wrapper">
      <div className="page-header-row">
        <div>
          <h1>Resume Analyzer</h1>
          <p className="subtitle">
            Upload your resume file or paste your skills and projects to check role fit.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <select
            aria-label="Target Role for Resume Analysis"
            className="mock-role-select"
            value={activeRole}
            onChange={(e) => handleRoleSelect(e.target.value)}
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <button type="button" className="secondary-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      {!analysis ? (
        <form onSubmit={handleAnalyze} className="panel-card">
          <div className="field-group">
            <label htmlFor="resume-file-upload">
              Upload Resume File (.txt, .md, .csv, .json)
            </label>
            <input
              id="resume-file-upload"
              type="file"
              accept=".txt,.md,.csv,.json,text/*"
              onChange={handleFileUpload}
            />
            {uploadedFileName && (
              <p className="subtitle" style={{ marginTop: "6px" }}>
                Selected file: <strong>{uploadedFileName}</strong>
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="resume-input">
              Resume Content / Skills / Project Details ({activeRole})
            </label>
            <textarea
              id="resume-input"
              rows={8}
              placeholder="Upload a text file above or paste your summary, skills, education, and project descriptions here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div style={{ marginTop: "14px", display: "flex", gap: "10px" }}>
            <button type="submit" className="primary-btn">
              Analyze Resume
            </button>
            {resumeText && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setResumeText("");
                  setUploadedFileName("");
                }}
              >
                Clear
              </button>
            )}
          </div>
        </form>
      ) : (
        <div className="panel-card">
          <div className="page-header-row" style={{ marginBottom: "18px" }}>
            <div>
              <span className="subtitle">
                Estimated ATS Match ({analysis.role}) • {analysis.fileName}
              </span>
              <h2 style={{ fontSize: "2.2rem", color: "var(--accent)", marginTop: "4px" }}>
                {analysis.atsScore}%
              </h2>
            </div>

            <button type="button" className="secondary-btn" onClick={handleReset}>
              Analyze Another
            </button>
          </div>

          <div className="kpi-grid-4" style={{ marginBottom: "18px" }}>
            <div className="kpi-card">
              <div className="kpi-title">Matched Keywords</div>
              <div className="kpi-value" style={{ color: "#16a34a" }}>
                {analysis.matched.length}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-title">Missing Keywords</div>
              <div className="kpi-value" style={{ color: "#d97706" }}>
                {analysis.missing.length}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-title">Target Role</div>
              <div className="kpi-value" style={{ fontSize: "1.1rem" }}>
                {analysis.role}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-title">Readiness</div>
              <div className="kpi-value" style={{ fontSize: "1.1rem" }}>
                {analysis.atsScore >= 75
                  ? "Strong"
                  : analysis.atsScore >= 55
                  ? "Moderate"
                  : "Needs Work"}
              </div>
            </div>
          </div>

          <div className="question-box" style={{ marginBottom: "12px" }}>
            <strong>Matched Skills:</strong>{" "}
            {analysis.matched.length > 0 ? analysis.matched.join(", ") : "None detected yet"}
          </div>

          <div className="question-box" style={{ marginBottom: "12px" }}>
            <strong>Suggested Keywords to Add:</strong>{" "}
            {analysis.missing.length > 0
              ? analysis.missing.join(", ")
              : "All core keywords covered!"}
          </div>

          <div className="question-box">
            <strong>Actionable Tip:</strong> {analysis.tips}
          </div>
        </div>
      )}

      {recentAnalyses.length > 0 && (
        <div className="panel-card" style={{ marginTop: "18px" }}>
          <h3 style={{ marginBottom: "12px" }}>Recent Resume Analyses</h3>
          {recentAnalyses.map((item) => (
            <div
              key={item.id}
              className="question-box session-meta"
              style={{ marginBottom: "8px", cursor: "pointer" }}
              onClick={() => setAnalysis(item)}
            >
              <span>
                <strong>{item.role}</strong> ({item.fileName || "Resume"}) — {item.date}
              </span>
              <strong>ATS: {item.atsScore}%</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}