import { useEffect, useMemo, useState } from "react";

const ROADMAP_STEPS_KEY = "interviewforge_roadmap_steps_v1";

const ROLE_ROADMAPS = {
  "Java Developer": [
    {
      phase: "Phase 1: Core Java & OOPs",
      duration: "Week 1–2",
      items: [
        "Classes, objects, inheritance, polymorphism, encapsulation, abstraction",
        "String pool, immutability, final/static, exception handling",
      ],
    },
    {
      phase: "Phase 2: Collections & Concurrency",
      duration: "Week 3",
      items: [
        "ArrayList, LinkedList, HashMap internals, equals/hashCode, Set & Queue",
        "Thread lifecycle, Runnable/Callable, synchronization basics",
      ],
    },
    {
      phase: "Phase 3: SQL, JDBC & Interview Polish",
      duration: "Week 4",
      items: [
        "Joins, GROUP BY, indexing, PreparedStatement & DAO pattern",
        "Practice explaining 2 end-to-end projects and solving core DSA problems",
      ],
    },
  ],
  "Java + Spring Boot Developer": [
    {
      phase: "Phase 1: Spring Core & Spring MVC",
      duration: "Week 1–2",
      items: [
        "IoC container, Dependency Injection, bean scopes & annotations",
        "DispatcherServlet, controllers, validation & exception handling",
      ],
    },
    {
      phase: "Phase 2: Spring Boot & REST APIs",
      duration: "Week 3",
      items: [
        "Auto-configuration, REST endpoints, HTTP status codes, DTOs",
        "Spring Data JPA / Hibernate mappings, pagination & MySQL persistence",
      ],
    },
    {
      phase: "Phase 3: Security & Deployment Readiness",
      duration: "Week 4",
      items: [
        "Authentication/authorization basics, CORS, environment configuration",
        "End-to-end full-stack demo + mock interview drills",
      ],
    },
  ],
  "Full-Stack Web Developer": [
    {
      phase: "Phase 1: Responsive Frontend (HTML, CSS, JS, React)",
      duration: "Week 1–2",
      items: [
        "Semantic layout, Flexbox/Grid, component state & props flow",
        "Forms, modal/drawer interactions, API integration & error states",
      ],
    },
    {
      phase: "Phase 2: Backend APIs & Relational Database",
      duration: "Week 3",
      items: [
        "REST CRUD endpoints, service/repository layers, request validation",
        "Normalized MySQL tables, foreign keys & clean query performance",
      ],
    },
    {
      phase: "Phase 3: Integration & System Walkthrough",
      duration: "Week 4",
      items: [
        "Connect React frontend to backend APIs and debug network/CORS issues",
        "Prepare concise architecture & trade-off explanations for interviews",
      ],
    },
  ],
  "Frontend React Engineer": [
    {
      phase: "Phase 1: Modern JS & React Fundamentals",
      duration: "Week 1–2",
      items: [
        "ES6+, array methods, closures, controlled components & hooks",
        "Derived state, conditional rendering & reusable UI components",
      ],
    },
    {
      phase: "Phase 2: State, Routing & Styling Systems",
      duration: "Week 3",
      items: [
        "Clean state lifting, loading/empty/error UI states, responsive CSS",
        "Accessibility basics, keyboard navigation & clean typography",
      ],
    },
    {
      phase: "Phase 3: Performance & UI Polish",
      duration: "Week 4",
      items: [
        "Avoid unnecessary re-renders, memoization when needed, layout consistency",
        "Build and review 2 complete interactive web apps",
      ],
    },
  ],
};

const ROLES = Object.keys(ROLE_ROADMAPS);

function readStoredSteps() {
  try {
    const raw = localStorage.getItem(ROADMAP_STEPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Roadmap({
  selectedRole = "Java Developer",
  onRoleChange,
  report,
  onBack,
}) {
  const [localRole, setLocalRole] = useState(
    ROLE_ROADMAPS[selectedRole] ? selectedRole : "Java Developer"
  );
  const activeRole = ROLE_ROADMAPS[selectedRole] ? selectedRole : localRole;

  const [completedSteps, setCompletedSteps] = useState(readStoredSteps);

  useEffect(() => {
    try {
      localStorage.setItem(ROADMAP_STEPS_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps]);

  const phases = ROLE_ROADMAPS[activeRole] || ROLE_ROADMAPS["Java Developer"];

  const totalRoleSteps = useMemo(
    () => phases.reduce((sum, phaseObj) => sum + phaseObj.items.length, 0),
    [phases]
  );

  const completedRoleSteps = useMemo(() => {
    let count = 0;
    phases.forEach((phaseObj, pIdx) => {
      phaseObj.items.forEach((_, iIdx) => {
        if (completedSteps.includes(`${activeRole}-${pIdx}-${iIdx}`)) {
          count += 1;
        }
      });
    });
    return count;
  }, [phases, completedSteps, activeRole]);

  const handleRoleSelect = (nextRole) => {
    if (onRoleChange) {
      onRoleChange(nextRole);
    } else {
      setLocalRole(nextRole);
    }
  };

  const toggleStep = (stepKey) => {
    setCompletedSteps((prev) =>
      prev.includes(stepKey)
        ? prev.filter((item) => item !== stepKey)
        : [...prev, stepKey]
    );
  };

  return (
    <div className="page-wrapper">
      <div className="page-header-row">
        <div>
          <h1>Preparation Roadmap</h1>
          <p className="subtitle">
            Structured step-by-step plan for <strong>{activeRole}</strong>.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
          <span className="mock-role-chip">
            Done: {completedRoleSteps} / {totalRoleSteps}
          </span>

          <select
            aria-label="Select Roadmap Role"
            className="mock-role-select"
            value={activeRole}
            onChange={(e) => handleRoleSelect(e.target.value)}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <button type="button" className="secondary-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      {report?.overallScore != null && (
        <div className="question-box" style={{ marginBottom: "16px" }}>
          <strong>Latest Mock Score:</strong> {report.overallScore}% — check off topics below as you revise them.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {phases.map((phaseObj, pIdx) => (
          <div key={phaseObj.phase} className="panel-card">
            <div className="page-header-row" style={{ marginBottom: "12px" }}>
              <h2 style={{ fontSize: "1.18rem" }}>{phaseObj.phase}</h2>
              <span className="mock-role-chip">{phaseObj.duration}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {phaseObj.items.map((item, iIdx) => {
                const key = `${activeRole}-${pIdx}-${iIdx}`;
                const checked = completedSteps.includes(key);
                return (
                  <label
                    key={key}
                    className="question-box"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      cursor: "pointer",
                      backgroundColor: checked ? "#f0fdf4" : "#faf9ff",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleStep(key)}
                      style={{ width: "16px", height: "16px" }}
                    />
                    <span
                      style={{
                        textDecoration: checked ? "line-through" : "none",
                        color: checked ? "#475569" : "inherit",
                      }}
                    >
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}