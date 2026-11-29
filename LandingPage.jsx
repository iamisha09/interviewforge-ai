import { useState } from "react";
import { loginUser, signupUser } from "../services/api";

export default function LandingPage({ onAuthSuccess }) {
  const [authMode, setAuthMode] = useState(null); // "login" | "signup" | null
  const [name, setName] = useState("Isha");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const heroPills = [
    { label: "Mock Interviews", icon: "💬", badgeClass: "green" },
    { label: "Resume Analysis", icon: "✨", badgeClass: "amber" },
    { label: "Coding Practice", icon: "</>", badgeClass: "purple" },
    { label: "Personalized Roadmap", icon: "🗺", badgeClass: "rose" },
  ];

  const whyChooseItems = [
    { title: "AI-Powered Feedback", icon: "🤖", badgeClass: "purple" },
    { title: "Personalized Learning Path", icon: "🎯", badgeClass: "amber" },
    { title: "Track Your Progress", icon: "📊", badgeClass: "green" },
    { title: "Boost Your Confidence", icon: "💜", badgeClass: "rose" },
  ];

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanName = name.trim();

    if (!cleanEmail || !cleanPassword) {
      setError("Please enter your email and password.");
      return;
    }
    if (authMode === "signup" && !cleanName) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);
    try {
      const data =
        authMode === "signup"
          ? await signupUser({
              name: cleanName,
              email: cleanEmail,
              password: cleanPassword,
              targetRole: "Java Developer",
            })
          : await loginUser({
              email: cleanEmail,
              password: cleanPassword,
            });

      const fallbackName =
        cleanEmail.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ") || "Isha";

      onAuthSuccess({
        id: data.id ?? null,
        name:
          data.name ||
          (authMode === "signup"
            ? cleanName
            : fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1)),
        email: data.email || cleanEmail,
        targetRole: data.targetRole || "Java Developer",
      });
    } catch (err) {
      setError(
        err.message ||
          "Cannot connect to backend server (http://localhost:8080). Make sure Spring Boot is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const playfairStyle = {
    fontFamily: "'Playfair Display', Georgia, serif",
  };

  return (
    <div className="landing-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap');
      `}</style>

      <header className="landing-nav">
        <div className="landing-brand">
          <span className="landing-brand-icon" aria-hidden="true">
            🎓
          </span>
          <span style={playfairStyle}>
            InterviewForge <strong>AI</strong>
          </span>
        </div>

        <nav className="landing-links" aria-label="Landing Navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-auth-actions">
          <button
            type="button"
            className="landing-login-btn"
            onClick={() => openAuthModal("login")}
          >
            Login
          </button>
          <button
            type="button"
            className="primary-btn landing-signup-btn"
            onClick={() => openAuthModal("signup")}
          >
            Sign Up
          </button>
        </div>
      </header>

      <section id="features" className="landing-hero">
        <div className="hero-copy">
          <h1 style={playfairStyle}>
            Ace Your Interviews
            <br />
            with AI-Powered Practice
          </h1>
          <p className="hero-sub">
            Get personalized mock interviews, coding practice, resume analysis and
            more!
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="primary-btn hero-primary-btn"
              onClick={() => openAuthModal("login")}
            >
              Start Your Journey →
            </button>
            <button
              type="button"
              className="hero-demo-btn"
              onClick={() => openAuthModal("login")}
            >
              <span className="play-circle" aria-hidden="true">
                ▶
              </span>
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-illustration-card">
            <svg viewBox="0 0 320 260" className="hero-svg">
              <defs>
                <linearGradient id="bgGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ede9fe" />
                  <stop offset="100%" stopColor="#ddd6fe" />
                </linearGradient>
                <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#312e81" />
                </linearGradient>
              </defs>

              <circle cx="160" cy="135" r="108" fill="url(#bgGlow)" />

              {/* Floating AI Score Card */}
              <rect
                x="28"
                y="26"
                width="98"
                height="44"
                rx="12"
                fill="#ffffff"
                stroke="#e2dcf8"
                strokeWidth="2"
              />
              <circle cx="48" cy="48" r="11" fill="#dcfce7" />
              <text x="43" y="52" fontSize="11" fontWeight="700" fill="#16a34a">
                ✓
              </text>
              <text x="66" y="44" fontSize="10" fontWeight="700" fill="#1e1b4b">
                AI Score
              </text>
              <text x="66" y="58" fontSize="11" fontWeight="800" fill="#6d4aff">
                92% Ready
              </text>

              {/* Floating Code Badge */}
              <rect
                x="208"
                y="34"
                width="86"
                height="40"
                rx="12"
                fill="#6d4aff"
              />
              <text
                x="251"
                y="58"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#ffffff"
              >
                {"<Java / AI />"}
              </text>

              {/* Main Interview / Code Monitor */}
              <rect
                x="56"
                y="84"
                width="208"
                height="122"
                rx="14"
                fill="url(#screenGrad)"
                stroke="#6d4aff"
                strokeWidth="3"
              />

              {/* Window Dots */}
              <circle cx="74" cy="99" r="3.5" fill="#f87171" />
              <circle cx="85" cy="99" r="3.5" fill="#fbbf24" />
              <circle cx="96" cy="99" r="3.5" fill="#4ade80" />

              {/* AI Bot Avatar Inside Screen */}
              <rect
                x="76"
                y="114"
                width="64"
                height="72"
                rx="10"
                fill="#4338ca"
              />
              <rect x="92" y="128" width="32" height="24" rx="7" fill="#ffffff" />
              <circle cx="102" cy="140" r="3" fill="#6d4aff" />
              <circle cx="114" cy="140" r="3" fill="#6d4aff" />
              <rect x="98" y="160" width="20" height="6" rx="3" fill="#a5b4fc" />

              {/* Code & Feedback Lines */}
              <rect x="154" y="116" width="90" height="10" rx="5" fill="#818cf8" />
              <rect x="154" y="134" width="72" height="8" rx="4" fill="#c4b5fd" />
              <rect x="154" y="149" width="84" height="8" rx="4" fill="#a78bfa" />
              <rect x="154" y="168" width="62" height="16" rx="8" fill="#22c55e" />
              <text
                x="185"
                y="179"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#ffffff"
              >
                PASSED
              </text>

              {/* Monitor Stand & Base */}
              <rect x="144" y="206" width="32" height="18" fill="#4338ca" />
              <rect x="114" y="222" width="92" height="10" rx="5" fill="#1e1b4b" />
            </svg>
          </div>
        </div>

        <div id="how-it-works" className="hero-pills-col">
          {heroPills.map((pill) => (
            <button
              key={pill.label}
              type="button"
              className="hero-pill-card"
              onClick={() => openAuthModal("login")}
            >
              <span className={`pill-icon-badge ${pill.badgeClass}`}>
                {pill.icon}
              </span>
              <span className="pill-label">{pill.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="about" className="why-choose-section">
        <h2 className="why-title">Why Choose InterviewForge AI?</h2>

        <div className="why-grid-4">
          {whyChooseItems.map((item) => (
            <button
              key={item.title}
              type="button"
              className="why-card"
              onClick={() => openAuthModal("login")}
            >
              <span className={`why-icon-badge ${item.badgeClass}`}>
                {item.icon}
              </span>
              <span className="why-card-label">{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      {authMode && (
        <div
          className="auth-modal-backdrop"
          onClick={() => setAuthMode(null)}
        >
          <div
            className="auth-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="auth-modal-top">
              <div>
                <h2>
                  {authMode === "login"
                    ? "Welcome Back 👋"
                    : "Create Your Account 🚀"}
                </h2>
                <p className="subtitle">
                  {authMode === "login"
                    ? "Login to access your InterviewForge AI Dashboard."
                    : "Sign up to start your personalized interview prep."}
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setAuthMode(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {authMode === "signup" && (
                <div className="field-group">
                  <label htmlFor="auth-name">Full Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              )}

              <div className="field-group">
                <label htmlFor="auth-email">Email</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && <p className="error-msg">{error}</p>}

              <button
                type="submit"
                className="primary-btn"
                disabled={loading}
                style={{ width: "100%", marginTop: "16px", fontSize: "1rem" }}
              >
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                  ? "Login to Dashboard →"
                  : "Sign Up & Enter Dashboard →"}
              </button>
            </form>

            <p className="auth-switch-text">
              {authMode === "login" ? (
                <>
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    className="link-inline-btn"
                    onClick={() => openAuthModal("signup")}
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="link-inline-btn"
                    onClick={() => openAuthModal("login")}
                  >
                    Login
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}