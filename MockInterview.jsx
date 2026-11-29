import { useState } from "react";

const ROLE_QUESTIONS = {
  "Java Developer": [
    "Tell me about yourself and your projects.",
    "How do HashMap and ConcurrentHashMap work internally in Java?",
    "Explain OOP pillars and how you apply them in real projects.",
    "What is the difference between checked and unchecked exceptions in Java?",
  ],
  "Java + Spring Boot Developer": [
    "Tell me about yourself and your projects.",
    "How does Dependency Injection and IoC work in Spring Boot?",
    "How do you handle exceptions globally and optimize JPA/Hibernate queries?",
    "How do you secure REST APIs and manage transactions in Spring Boot?",
  ],
  "Full-Stack Web Developer": [
    "Tell me about yourself and your projects.",
    "How do React state updates and REST/Spring Boot backend APIs connect end-to-end?",
    "How do you design relational MySQL schemas and avoid N+1 or slow queries?",
    "How do you debug UI alignment or API errors across frontend and backend?",
  ],
  "Frontend React Engineer": [
    "Tell me about yourself and your projects.",
    "How does React re-rendering work and when do you use useMemo or useCallback?",
    "How do you structure modular components and responsive CSS layouts?",
    "How do you handle loading, empty, and error states cleanly in React?",
  ],
  "Interview Question ": [
  "What is OOP in Java?",
  "What is the difference between an interface and an abstract class?",
  "What is the difference between == and .equals() in Java?",
  "What is the difference between ArrayList and LinkedList?",
  "What is exception handling in Java?",
  "What is Spring Boot?",
  "What is Dependency Injection?",
  "What is Binary Search?",
  "What is the time complexity of HashMap lookup?",
  "What is the difference between Stack and Queue?",
  ],
  
  "SQL & Database Developer": [
    "Tell me about yourself and your database experience.",
    "What is the difference between INNER JOIN, LEFT JOIN, and subqueries?",
    "How do indexes work in MySQL and when can an index slow down writes?",
    "Explain ACID properties and normalization (1NF, 2NF, 3NF) with examples.",
    "What is the difference between Primary Key and Foreign Key?"
  ],
  "DSA & Problem Solving": [
    "Tell me about yourself and your coding practice.",
    "How does Binary Search work and what are its time and space complexities?",
    "When would you choose a HashMap vs a Stack or Queue to solve a problem?",
    "How do you optimize an O(n²) brute-force solution down to O(n log n) or O(n)?",
    "Best Time to Buy and Sell Stock",
  ],
  "Generative AI ":  [
    "What is Generative AI?",
    "What is Prompt Engineering?",
    "What is an LLM?",
    "What is RAG?",
    "What is the difference between AI, Machine Learning, Deep Learning, and Generative AI?",
    "What is a Token in Generative AI?",
    "What is Temperature in an AI model?",
    "What are Embeddings?",
    "What is a Vector Database?",
  ]

};

const ROLES = Object.keys(ROLE_QUESTIONS);

export default function MockInterview({
  selectedRole = "Java Developer",
  onRoleChange,
  onFinishSession,
  onBack,
}) {
  const [localRole, setLocalRole] = useState(selectedRole);
  const activeRole = onRoleChange ? selectedRole : localRole;

  const questions =
    ROLE_QUESTIONS[activeRole] || ROLE_QUESTIONS["Java Developer"];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [scores, setScores] = useState([]);
  const [lastFeedback, setLastFeedback] = useState(null);

  const currentQuestion = questions[questionIndex];

  const handleSelectRole = (newRole) => {
    if (onRoleChange) {
      onRoleChange(newRole);
    } else {
      setLocalRole(newRole);
    }
    setQuestionIndex(0);
    setAnswer("");
    setScores([]);
    setLastFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = answer.trim();
    if (!trimmed) return;

    const wordCount = trimmed.split(/\s+/).length;
    const computedScore = Math.min(96, Math.max(62, 58 + wordCount * 2));
    const updatedScores = [...scores, computedScore];
    setScores(updatedScores);

    const isLast = questionIndex >= questions.length - 1;
    const avg = Math.round(
      updatedScores.reduce((sum, val) => sum + val, 0) / updatedScores.length
    );

    if (isLast) {
      if (onFinishSession) {
        onFinishSession({
          role: activeRole,
          averageScore: avg,
          totalQuestions: updatedScores.length,
        });
      }
      return;
    }

    setLastFeedback({
      score: computedScore,
      note:
        wordCount >= 12
          ? "Good detail! Try highlighting your specific role and measurable impact."
          : "Clear start—add a concrete project example and technical trade-off next.",
    });
    setAnswer("");
    setQuestionIndex((prev) => prev + 1);
  };

  return (
    <div className="mock-page-shell">
      <div className="mock-stage-card">
        <header className="mock-card-header">
          <div className="mock-brand">
            <span className="mock-brand-cap" aria-hidden="true">
              🎓
            </span>
            <span>
              InterviewForge <strong>AI</strong>
            </span>
          </div>

          <button
            type="button"
            className="mock-back-btn"
            onClick={onBack}
          >
            ← Back
          </button>
        </header>

        <div className="mock-title-row">
          <h1 className="mock-main-heading">AI MOCK INTERVIEW</h1>

          <select
            aria-label="Select Interview Role"
            className="mock-role-select"
            value={activeRole}
            onChange={(e) => handleSelectRole(e.target.value)}
          >
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div className="mock-bot-stage">
          <div className="mock-bot-row">
            <span className="wave-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>

            <div className="mock-bot-avatar" aria-hidden="true">
              <div className="bot-antenna" />
              <div className="bot-head">
                <span className="bot-eye" />
                <span className="bot-eye" />
                <span className="bot-smile" />
              </div>
              <div className="bot-torso">
                <span className="bot-heart">♡</span>
              </div>
            </div>

            <span className="wave-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="mock-prompt-wrap">
            <span className="mock-chat-badge" aria-hidden="true">
              💬
            </span>
            <div className="mock-prompt-bubble">{currentQuestion}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mock-answer-form">
          <textarea
            className="mock-answer-input"
            placeholder="Type your answer..."
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          {lastFeedback && (
            <div className="mock-inline-feedback">
              <span>
                <strong>Last Answer Score: {lastFeedback.score}%</strong> —{" "}
                {lastFeedback.note}
              </span>
              <span className="mock-q-counter">
                Q {questionIndex + 1}/{questions.length}
              </span>
            </div>
          )}

          <div className="mock-submit-row">
            <button
              type="submit"
              className="mock-submit-btn"
              disabled={!answer.trim()}
            >
              <span aria-hidden="true">✈</span>
              <span>Submit</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}