const API_BASE = "http://localhost:8080/api";

export async function signupUser(payload) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Signup failed");
  }
  return data;
}

export async function loginUser(payload) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Invalid email or password");
  }
  return data;
}

export async function fetchInterviewSessions(userId) {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
  const res = await fetch(`${API_BASE}/interviews${query}`);
  if (!res.ok) {
    throw new Error("Failed to fetch interview sessions");
  }
  return res.json();
}

export async function saveInterviewSession(sessionPayload) {
  const res = await fetch(`${API_BASE}/interviews`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sessionPayload),
  });
  if (!res.ok) {
    throw new Error("Failed to save interview session");
  }
  return res.json();
}