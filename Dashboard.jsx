const ROLES = [
  "Java Developer",
  "Java + Spring Boot Developer",
  "Full-Stack Web Developer",
  "Frontend React Engineer",
];

const EMPTY_WEEKLY_SCORES = [
  { day: "Mon", score: 0 },
  { day: "Tue", score: 0 },
  { day: "Thu", score: 0 },
  { day: "Fri", score: 0 },
  { day: "Sat", score: 0 },
  { day: "Sun", score: 0 },
];

export default function Dashboard({
  selectedRole,
  onRoleChange,
  completedCount = 0,
  latestScore = null,
  onNavigate,
}) {
  const weeklyData = EMPTY_WEEKLY_SCORES.map((item, idx) =>
    idx === EMPTY_WEEKLY_SCORES.length - 1 && latestScore != null
      ? { ...item, score: latestScore }
      : item
  );

  const points = weeklyData.map((item, idx) => {
    const x = 52 + idx * 82;
    const y = 150 - (item.score / 100) * 130;
    return { ...item, x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="page-wrapper">
      <header className="top-bar">
        <div>
          <h1>
            Hello, Isha!{" "}
            <span className="wave-emoji" aria-hidden="true">
              👋
            </span>
          </h1>
          <p className="subtitle">
            Keep going! You&apos;re one step closer to your dream job.
          </p>
        </div>

        <div className="top-bar-actions">
          <span className="streak-pill">
            <span className="streak-emoji" aria-hidden="true">
              🔥
            </span>{" "}
            0 Day Streak
          </span>
          <select
            aria-label="Select Target Role"
            value={selectedRole}
            onChange={(e) => onRoleChange(e.target.value)}
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="profile-chip"
            onClick={() => onNavigate("performance-report")}
          >
            <span className="avatar-dot">V</span>
          </button>
        </div>
      </header>

      <section className="kpi-grid-4">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-badge amber" aria-hidden="true">
              🏆
            </span>
            <span>Total Interviews</span>
          </div>
          <strong className="kpi-value">{completedCount}</strong>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-badge yellow" aria-hidden="true">
              ⭐
            </span>
            <span>Average Score</span>
          </div>
          <strong className="kpi-value accent-text">
            {latestScore != null ? `${latestScore}%` : "--"}
          </strong>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-badge green" aria-hidden="true">
              ✅
            </span>
            <span>Strongest Skill</span>
          </div>
          <strong className="kpi-value">--</strong>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-badge rose" aria-hidden="true">
              ⚠️
            </span>
            <span>Needs Improvement</span>
          </div>
          <strong className="kpi-value warn-text">--</strong>
        </div>
      </section>

      <section className="dashboard-split-grid">
        <div className="panel-card">
          <h2 className="panel-title">Your Performance Overview</h2>
          <div className="chart-box">
            <svg
              viewBox="0 0 540 175"
              className="chart-svg"
              role="img"
              aria-label="Weekly performance score chart"
            >
              <line
                x1="36"
                y1="20"
                x2="515"
                y2="20"
                stroke="#e2dcf8"
                strokeDasharray="3 3"
              />
              <line
                x1="36"
                y1="52.5"
                x2="515"
                y2="52.5"
                stroke="#e2dcf8"
                strokeDasharray="3 3"
              />
              <line
                x1="36"
                y1="85"
                x2="515"
                y2="85"
                stroke="#e2dcf8"
                strokeDasharray="3 3"
              />
              <line
                x1="36"
                y1="117.5"
                x2="515"
                y2="117.5"
                stroke="#e2dcf8"
                strokeDasharray="3 3"
              />
              <line
                x1="36"
                y1="150"
                x2="515"
                y2="150"
                stroke="#cbd5e1"
              />

              <text x="6" y="24" fontSize="11" fill="#64748b">
                100
              </text>
              <text x="12" y="56" fontSize="11" fill="#64748b">
                75
              </text>
              <text x="12" y="89" fontSize="11" fill="#64748b">
                50
              </text>
              <text x="12" y="121" fontSize="11" fill="#64748b">
                25
              </text>
              <text x="18" y="153" fontSize="11" fill="#64748b">
                0
              </text>

              <polyline
                fill="none"
                stroke="#6d4aff"
                strokeWidth="3"
                points={polylinePoints}
              />

              {points.map((pt, index) => {
                const isLast = index === points.length - 1;
                return (
                  <g key={pt.day}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isLast ? 5.5 : 4}
                      fill={isLast ? "#6d4aff" : "#ffffff"}
                      stroke="#6d4aff"
                      strokeWidth="2.5"
                    />
                    {isLast && latestScore != null && (
                      <g>
                        <rect
                          x={pt.x - 18}
                          y={pt.y - 26}
                          width="36"
                          height="18"
                          rx="6"
                          fill="#6d4aff"
                        />
                        <text
                          x={pt.x}
                          y={pt.y - 14}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fill="#ffffff"
                        >
                          {pt.score}%
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="chart-days">
              {weeklyData.map((item) => (
                <span key={item.day}>{item.day}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="panel-card rec-card rec-with-target">
          <div>
            <h2 className="panel-title">Recommended Next Practice</h2>
            <span className="rec-badge" aria-hidden="true">
              ⚡
            </span>
            <h3 className="rec-topic">Java OOPs Concepts</h3>
            <p className="rec-desc">
              Based on your performance, focus on OOPs in Java.
            </p>
          </div>

          <div className="rec-bottom-row">
            <button
              type="button"
              className="primary-btn"
              onClick={() => onNavigate("question-bank")}
            >
              Start Practice →
            </button>

            <svg
              className="target-art"
              viewBox="0 0 84 84"
              width="76"
              height="76"
              aria-hidden="true"
            >
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="#fee2e2"
                stroke="#ef4444"
                strokeWidth="5"
              />
              <circle
                cx="42"
                cy="42"
                r="22"
                fill="#ffffff"
                stroke="#ef4444"
                strokeWidth="5"
              />
              <circle cx="42" cy="42" r="10" fill="#ef4444" />
              <line
                x1="68"
                y1="16"
                x2="45"
                y2="39"
                stroke="#334155"
                strokeWidth="3"
              />
              <polygon points="42,42 51,40 44,33" fill="#f59e0b" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}