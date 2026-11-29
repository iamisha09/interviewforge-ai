import { useEffect, useMemo, useState } from "react";

const QB_SOLVED_KEY = "interviewforge_qb_solved_v1";
const QB_DRAFTS_KEY = "interviewforge_qb_drafts_v1";

const PROBLEMS = [
  {
    id: 1,
    title: "Two Sum / Pair with Target",
    role: "DSA & Problem Solving",
    difficulty: "Easy",
    topic: "Arrays & HashMap",
    prompt:
      "Given an array of integers and a target sum, return indices or elements of two numbers that add up to target. Explain your optimal time and space complexity.",
    starterCode: `// Write your solution / approach here\nfunction twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (map.has(need)) return [map.get(need), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    hint: "Use a HashMap/Map to store seen values and check (target - current) in O(1) average time.",
    expectedTokens: ["map", "target", "return"],
  },
  {
    id: 2,
    title: "Peak Index in a Mountain Array",
    role: "DSA & Problem Solving",
    difficulty: "Easy",
    topic: "Binary Search",
    prompt:
      "Given a mountain array where values strictly increase to a peak and then strictly decrease, find the index of the peak element in O(log n) time.",
    starterCode: `// Binary Search on Mountain Array\nint peakIndex(int[] arr) {\n  int low = 0, high = arr.length - 1;\n  while (low < high) {\n    int mid = low + (high - low) / 2;\n    if (arr[mid] < arr[mid + 1]) low = mid + 1;\n    else high = mid;\n  }\n  return low;\n}`,
    hint: "Compare arr[mid] with arr[mid + 1] to decide whether the slope is going up or down.",
    expectedTokens: ["mid", "low", "high"],
  },
  {
    id: 3,
    title: "Custom HashMap & Equals/HashCode Contract",
    role: "Java Developer",
    difficulty: "Medium",
    topic: "Java & OOPs",
    prompt:
      "Explain why overriding equals() without hashCode() breaks HashMap lookup in Java, and write a small key class or method showing proper contract usage.",
    starterCode: `// Key class example in Java\npublic class StudentKey {\n  private final int id;\n  public StudentKey(int id) { this.id = id; }\n  // override equals and hashCode\n}`,
    hint: "Equal objects must produce the same hashCode so the bucket lookup matches.",
    expectedTokens: ["equals", "hashcode", "id"],
  },
  {
    id: 4,
    title: "REST Controller & Global Exception Handling",
    role: "Java + Spring Boot Developer",
    difficulty: "Medium",
    topic: "Spring Boot",
    prompt:
      "Design a clean Spring Boot REST endpoint for fetching an item by ID and handling ResourceNotFoundException with a proper HTTP status code.",
    starterCode: `// Spring Boot REST example\n@RestController\n@RequestMapping("/api/items")\npublic class ItemController {\n  @GetMapping("/{id}")\n  public String getItem(@PathVariable Long id) {\n    return "Item #" + id;\n  }\n}`,
    hint: "Use @RestController, @GetMapping, @PathVariable, and @ControllerAdvice / @ExceptionHandler.",
    expectedTokens: ["getmapping", "pathvariable", "return"],
  },
  {
    id: 5,
    title: "Controlled Form & Live Search in React",
    role: "Frontend React Engineer",
    difficulty: "Easy",
    topic: "React",
    prompt:
      "Create a clean React component/handler that filters a list based on search input state without mutating the original array.",
    starterCode: `// React filter snippet\nfunction filterItems(items, query) {\n  const q = query.trim().toLowerCase();\n  return items.filter((item) => item.toLowerCase().includes(q));\n}`,
    hint: "Keep input in useState and derive filtered results cleanly with .filter().",
    expectedTokens: ["filter", "includes", "return"],
  },
  {
    id: 6,
    title: "Second Highest Salary & Join Query",
    role: "SQL & Database Developer",
    difficulty: "Medium",
    topic: "SQL & MySQL",
    prompt:
      "Write a SQL query to find the second highest salary from an Employee table or fetch department-wise totals using GROUP BY.",
    starterCode: `-- Write SQL query here\nSELECT MAX(salary) AS second_highest\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);`,
    hint: "Subquery with MAX(salary) or DISTINCT + ORDER BY + LIMIT/OFFSET works cleanly in MySQL.",
    expectedTokens: ["select", "from", "where"],
  },
  {
    id: 7,
    title: "Full-Stack API Error & Loading State Flow",
    role: "Full-Stack Web Developer",
    difficulty: "Medium",
    topic: "Full-Stack",
    prompt:
      "Show how a frontend client handles loading, success, and error states while calling a backend REST API endpoint.",
    starterCode: `// Async fetch with loading & error handling\nasync function fetchData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error("Request failed");\n    return await res.json();\n  } catch (err) {\n    return { error: err.message };\n  }\n}`,
    hint: "Always check res.ok and wrap async calls in try/catch so UI errors are handled gracefully.",
    expectedTokens: ["try", "catch", "fetch"],
  },
];

function readSolvedIds() {
  try {
    const raw = localStorage.getItem(QB_SOLVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readDrafts() {
  try {
    const raw = localStorage.getItem(QB_DRAFTS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export default function QuestionBank({
  selectedRole = "Java Developer",
  onRoleChange,
  onBack,
}) {
  const firstProblem = PROBLEMS[0];
  const initialDrafts = readDrafts();

  const [localRole, setLocalRole] = useState(selectedRole);
  const activeRole = onRoleChange ? selectedRole : localRole;

  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(firstProblem.id);
  const [draftsById, setDraftsById] = useState(initialDrafts);
  const [code, setCode] = useState(
    initialDrafts[firstProblem.id] ?? firstProblem.starterCode
  );
  const [showHint, setShowHint] = useState(false);
  const [solvedIds, setSolvedIds] = useState(readSolvedIds);
  const [runOutput, setRunOutput] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(QB_SOLVED_KEY, JSON.stringify(solvedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [solvedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(QB_DRAFTS_KEY, JSON.stringify(draftsById));
    } catch {
      // Ignore storage quota errors
    }
  }, [draftsById]);

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter((prob) => {
      const matchesDifficulty =
        difficultyFilter === "All" || prob.difficulty === difficultyFilter;
      return matchesDifficulty;
    });
  }, [difficultyFilter]);

  const roleSuggestedProblems = useMemo(() => {
    return filteredProblems.filter((p) => p.role === activeRole);
  }, [filteredProblems, activeRole]);

  const currentProblem =
    filteredProblems.find((p) => p.id === selectedId) ||
    filteredProblems[0] ||
    firstProblem;

  const handleSelectProblem = (prob) => {
    setSelectedId(prob.id);
    setCode(draftsById[prob.id] ?? prob.starterCode);
    setShowHint(false);
    setRunOutput(null);
  };

  const handleRoleChange = (role) => {
    if (onRoleChange) {
      onRoleChange(role);
    } else {
      setLocalRole(role);
    }
    const matching = PROBLEMS.find((p) => p.role === role);
    if (matching) {
      handleSelectProblem(matching);
    }
  };

  const handleCodeChange = (nextCode) => {
    setCode(nextCode);
    setDraftsById((prev) => ({ ...prev, [currentProblem.id]: nextCode }));
  };

  const handleRunCheck = () => {
    const trimmed = code.trim();
    if (!trimmed) {
      setRunOutput({
        ok: false,
        message: "Please write some code or logic before running check.",
      });
      return;
    }

    const lowerCode = trimmed.toLowerCase();
    const matchedCount = currentProblem.expectedTokens.filter((token) =>
      lowerCode.includes(token)
    ).length;

    const passed = matchedCount >= 2 && trimmed.length >= 35;

    if (passed && !solvedIds.includes(currentProblem.id)) {
      setSolvedIds((prev) => [...prev, currentProblem.id]);
    }

    setRunOutput({
      ok: passed,
      message: passed
        ? `Check passed (${matchedCount}/${currentProblem.expectedTokens.length} core constructs detected). Marked as solved & saved!`
        : `Partial logic detected (${matchedCount}/${currentProblem.expectedTokens.length} key constructs). Check the hint and complete your implementation.`,
    });
  };

  return (
    <div className="page-wrapper">
      <div className="page-header-row">
        <div>
          <h1>Coding Practice</h1>
          <p className="subtitle">
            Practice role-focused problems, test your logic, and track solved challenges.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <span className="mock-role-chip">
            Solved: {solvedIds.length} / {PROBLEMS.length}
          </span>

          <select
            aria-label="Filter by Difficulty"
            className="mock-role-select"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
          </select>

          <button type="button" className="secondary-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      <div className="coding-layout-grid">
        <div className="panel-card coding-list-panel">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <h2 style={{ fontSize: "1.1rem" }}>Problems</h2>
            <span className="subtitle" style={{ fontSize: "0.82rem" }}>
              Focus: {activeRole}
            </span>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
            {[
              "Java Developer",
              "Java + Spring Boot Developer",
              "Full-Stack Web Developer",
              "Frontend React Engineer",
              "SQL & Database Developer",
              "DSA & Problem Solving",
            ].map((r) => (
              <button
                key={r}
                type="button"
                className={activeRole === r ? "primary-btn" : "secondary-btn"}
                style={{ padding: "6px 10px", fontSize: "0.78rem" }}
                onClick={() => handleRoleChange(r)}
              >
                {r.split(" ")[0]}
              </button>
            ))}
          </div>

          {roleSuggestedProblems.length > 0 && (
            <p className="subtitle" style={{ fontSize: "0.82rem", marginBottom: "10px" }}>
              Recommended for {activeRole}: {roleSuggestedProblems.length} problem(s)
            </p>
          )}

          <div className="coding-problem-list">
            {filteredProblems.map((prob) => {
              const isSelected = prob.id === currentProblem.id;
              const isSolved = solvedIds.includes(prob.id);
              return (
                <button
                  key={prob.id}
                  type="button"
                  className={`coding-problem-item ${isSelected ? "active" : ""}`}
                  onClick={() => handleSelectProblem(prob)}
                >
                  <div>
                    <div className="coding-prob-title">
                      {isSolved ? "✓ " : ""}
                      {prob.title}
                    </div>
                    <div className="coding-prob-meta">
                      {prob.topic} • {prob.role}
                    </div>
                  </div>
                  <span className="coding-diff-badge">{prob.difficulty}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-card">
          <div className="page-header-row" style={{ marginBottom: "12px" }}>
            <div>
              <h2 style={{ fontSize: "1.3rem" }}>{currentProblem.title}</h2>
              <p className="subtitle">
                {currentProblem.topic} • {currentProblem.difficulty}
              </p>
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowHint((prev) => !prev)}
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          <div className="question-box" style={{ marginBottom: "12px" }}>
            {currentProblem.prompt}
          </div>

          {showHint && (
            <div className="question-box" style={{ marginBottom: "12px", backgroundColor: "#f3efff" }}>
              <strong>Hint:</strong> {currentProblem.hint}
            </div>
          )}

          <div className="field-group">
            <label htmlFor="code-editor-box">Code / Solution</label>
            <textarea
              id="code-editor-box"
              className="coding-editor-textarea"
              rows={10}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
            />
          </div>

          <div style={{ marginTop: "14px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" className="primary-btn" onClick={handleRunCheck}>
              Run Check
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                handleCodeChange(currentProblem.starterCode);
                setRunOutput(null);
              }}
            >
              Reset Starter
            </button>
          </div>

          {runOutput && (
            <div
              className="question-box"
              style={{
                marginTop: "14px",
                borderColor: runOutput.ok ? "#86efac" : "#fcd34d",
                backgroundColor: runOutput.ok ? "#f0fdf4" : "#fffbeb",
              }}
            >
              {runOutput.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}