import { useEffect, useState } from "react";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import MockInterview from "./pages/MockInterview";
import QuestionBank from "./pages/QuestionBank";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import PerformanceReport from "./pages/PerformanceReport";
import Roadmap from "./pages/Roadmap";
import LeetCodeSection from "./pages/LeetCodeSection";
import {
  fetchInterviewSessions,
  saveInterviewSession,
} from "./services/api";

export default function App() {
  const [user, setUser] = useState(null); // null => Landing Page dikhega
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedRole, setSelectedRole] = useState("Java Developer");
  const [latestReport, setLatestReport] = useState(null);
  const [history, setHistory] = useState([]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "⌂" },
    { id: "mock-interview", label: "Mock Interview", icon: "💬" },
    { id: "resume-analyzer", label: "Resume Analyzer", icon: "📄" },
    { id: "question-bank", label: "Coding Practice", icon: "</>" },
    { id: "leetcode", label: "LeetCode", icon: "⚡" },
    { id: "performance-report", label: "Performance", icon: "📈" },
    { id: "roadmap", label: "Roadmap", icon: "🗺" },
    { id: "interview-history", label: "Interview History", icon: "🕒" },
  ];

  const buildReportFromSession = (role, score, feedback) => ({
    role: role || selectedRole,
    overallScore: score ?? 0,
    technicalKnowledge: score ?? 0,
    communication: score ?? 0,
    problemSolving: score ?? 0,
    confidence: score ?? 0,
    feedback: feedback || "",
    topicsToImprove: ["Practice more mock questions to identify weak areas"],
    recommendedQuestions: [
      "Explain core OOP concepts with a practical example.",
      "How do you approach debugging a tricky problem step by step?",
    ],
  });

  useEffect(() => {
    if (!user) {
      setHistory([]);
      setLatestReport(null);
      return;
    }

    if (user.targetRole) {
      setSelectedRole(user.targetRole);
    }

    let cancelled = false;

    async function loadSessions() {
      try {
        const sessions = await fetchInterviewSessions(user.id);
        if (cancelled || !Array.isArray(sessions)) return;

        const formattedHistory = sessions.map((session, idx) => ({
          id: session.id ?? `session-${idx}`,
          role: session.role || user.targetRole || "Java Developer",
          score: session.score ?? session.overallScore ?? 0,
          feedback: session.feedback || "",
          date:
            session.createdAt ||
            session.date ||
            new Date().toLocaleDateString(),
        }));

        setHistory(formattedHistory);

        if (formattedHistory.length > 0) {
          const topSession = formattedHistory[0];
          setLatestReport(
            buildReportFromSession(
              topSession.role,
              topSession.score,
              topSession.feedback
            )
          );
        } else {
          setLatestReport(null);
        }
      } catch (err) {
        console.error("Failed to load interview sessions:", err);
      }
    }

    loadSessions();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setActivePage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setHistory([]);
    setLatestReport(null);
    setActivePage("dashboard");
  };

  const handleInterviewFinish = async (summary) => {
    const score = summary?.averageScore ?? summary?.score ?? 0;
    const role = summary?.role || selectedRole;
    const feedback = summary?.feedback || "";
    const reportObj = buildReportFromSession(role, score, feedback);

    setLatestReport(reportObj);

    const fallbackEntry = {
      id: Date.now(),
      role: reportObj.role,
      score: reportObj.overallScore,
      feedback: reportObj.feedback,
      date: new Date().toLocaleDateString(),
    };

    try {
      const saved = await saveInterviewSession({
        userId: user?.id ?? null,
        role: reportObj.role,
        score: reportObj.overallScore,
        feedback: reportObj.feedback,
      });

      const savedEntry = {
        id: saved?.id ?? fallbackEntry.id,
        role: saved?.role ?? fallbackEntry.role,
        score: saved?.score ?? fallbackEntry.score,
        feedback: saved?.feedback ?? fallbackEntry.feedback,
        date: saved?.createdAt || saved?.date || fallbackEntry.date,
      };

      setHistory((prev) => [savedEntry, ...prev]);
    } catch (err) {
      console.error("Failed to save interview session:", err);
      setHistory((prev) => [fallbackEntry, ...prev]);
    }

    setActivePage("performance-report");
  };

  // Jab tak login nahi hoga, front page (LandingPage) hi dikhega
  if (!user) {
    return <LandingPage onAuthSuccess={handleAuthSuccess} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "mock-interview":
        return (
          <MockInterview
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
            onFinishSession={handleInterviewFinish}
            onBack={() => setActivePage("dashboard")}
          />
        );
      case "resume-analyzer":
        return (
          <ResumeAnalyzer
            selectedRole={selectedRole}
            onBack={() => setActivePage("dashboard")}
          />
        );
      case "question-bank":
        return (
          <QuestionBank
            selectedRole={selectedRole}
            onBack={() => setActivePage("dashboard")}
          />
        );
      case "leetcode":
        return <LeetCodeSection onBack={() => setActivePage("dashboard")} />;
      case "performance-report":
        return (
          <PerformanceReport
            report={latestReport}
            selectedRole={selectedRole}
            onGoToRoadmap={() => setActivePage("roadmap")}
            onBack={() => setActivePage("dashboard")}
          />
        );
      case "roadmap":
        return (
          <Roadmap
            selectedRole={selectedRole}
            report={latestReport}
            onBack={() => setActivePage("dashboard")}
          />
        );
      case "interview-history":
        return (
          <div className="page-wrapper">
            <div className="page-header-row">
              <div>
                <h1>Interview History</h1>
                <p className="subtitle">
                  Your completed mock interview sessions will appear here.
                </p>
              </div>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setActivePage("dashboard")}
              >
                ← Back to Dashboard
              </button>
            </div>

            <div className="panel-card">
              {history.length === 0 ? (
                <p className="subtitle">
                  No interviews completed yet. Start a Mock Interview to record
                  your first score.
                </p>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="question-box session-meta">
                    <span>
                      <strong>{item.role}</strong> — {item.date}
                    </span>
                    <strong>Score: {item.score}%</strong>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      case "dashboard":
      default:
        return (
          <Dashboard
            userName={user.name}
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
            completedCount={history.length}
            latestScore={latestReport?.overallScore ?? null}
            onNavigate={setActivePage}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar dark-sidebar">
        <div>
          <div className="brand-title dark-brand">
            <span>🎓</span> InterviewForge <span>AI</span>
          </div>

          <nav className="nav-list">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-btn dark-nav-btn ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer dark-footer">
          <button
            type="button"
            className="nav-btn dark-nav-btn"
            onClick={() => setActivePage("dashboard")}
          >
            <span className="nav-icon">⚙</span>
            <span>Settings</span>
          </button>
          <button
            type="button"
            className="nav-btn dark-nav-btn"
            onClick={handleLogout}
          >
            <span className="nav-icon">↪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}