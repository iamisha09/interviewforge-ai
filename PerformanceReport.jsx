export default function PerformanceReport({
  report,
  selectedRole = "Java Developer",
  onGoToRoadmap,
  onBack,
}) {
  const roleName = report?.role || selectedRole;
  const overall = report?.overallScore ?? 0;
  const technical = report?.technicalKnowledge ?? overall;
  const communication = report?.communication ?? overall;
  const problemSolving = report?.problemSolving ?? overall;
  const confidence = report?.confidence ?? overall;

  const metrics = [
    { label: "Technical Knowledge", value: technical },
    { label: "Communication Clarity", value: communication },
    { label: "Problem Solving", value: problemSolving },
    { label: "Confidence & Structure", value: confidence },
  ];

  const topicsToImprove = report?.topicsToImprove || [
    "Explain edge cases, time/space complexity, and trade-offs clearly",
    "Connect project decisions directly to real-world constraints",
  ];

  const recommendedQuestions = report?.recommendedQuestions || [
    "How do you debug a tricky issue when logs show no obvious error?",
    "Walk through a project feature you built from design to testing.",
  ];

  const readinessLabel = !report
    ? "Baseline"
    : overall >= 75
    ? "Interview Ready"
    : overall >= 50
    ? "Developing"
    : "Needs Practice";

  return (
    <div className="page-wrapper">
      <div className="page-header-row">
        <div>
          <h1>Performance Report</h1>
          <p className="subtitle">
            Evaluation summary and focus areas for <strong>{roleName}</strong>.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button type="button" className="primary-btn" onClick={onGoToRoadmap}>
            View Roadmap →
          </button>
          <button type="button" className="secondary-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      {!report ? (
        <div className="panel-card">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "8px" }}>
            No Interview Session Recorded Yet
          </h2>
          <p className="subtitle">
            Complete a Mock Interview session to generate your detailed score report. Here is a baseline template for <strong>{roleName}</strong>:
          </p>
        </div>
      ) : null}

      <div className="panel-card" style={{ marginTop: "14px" }}>
        <div className="page-header-row" style={{ marginBottom: "18px" }}>
          <div>
            <span className="subtitle">Overall Session Score</span>
            <h2 style={{ fontSize: "2.3rem", color: "var(--accent)", marginTop: "4px" }}>
              {overall}%
            </h2>
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
            <span className="mock-role-chip">{readinessLabel}</span>
            <span className="mock-role-chip">{roleName}</span>
          </div>
        </div>

        <div className="kpi-grid-4" style={{ marginBottom: "20px" }}>
          {metrics.map((m) => (
            <div key={m.label} className="kpi-card">
              <div className="kpi-title">{m.label}</div>
              <div className="kpi-value">{m.value}%</div>
            </div>
          ))}
        </div>

        {report?.feedback && (
          <>
            <h3 style={{ fontSize: "1.08rem", marginBottom: "10px" }}>
              Session Feedback
            </h3>
            <div className="question-box" style={{ marginBottom: "20px" }}>
              {report.feedback}
            </div>
          </>
        )}

        <h3 style={{ fontSize: "1.08rem", marginBottom: "10px" }}>
          Topics to Improve
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
          {topicsToImprove.map((topic) => (
            <div key={topic} className="question-box">
              {topic}
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: "1.08rem", marginBottom: "10px" }}>
          Recommended Follow-Up Questions
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {recommendedQuestions.map((q) => (
            <div key={q} className="question-box">
              {q}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}