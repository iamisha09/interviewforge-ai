import { useEffect, useMemo, useState } from "react";
import "./LeetCodeSection.css";

const SOLVED_STORAGE_KEY = "interviewforge_lc_solved_v1";
const DRAFTS_STORAGE_KEY = "interviewforge_lc_drafts_v1";

const TOPICS = [
  "Stack",
  "Array",
  "ArrayList",
  "LinkedList",
  "Dynamic Programming",
  "Binary Search",
  "Recursion",
  "Queue",
  "String",
  "Heaps",
  "Tree",
  "Graphs",
];

const LEETCODE_PROBLEMS = [
  {
    id: "lc-stack-1",
    lcNumber: "LC 20",
    title: "Valid Parentheses",
    topic: "Stack",
    difficulty: "Easy",
    prompt:
      "Given a string s containing just '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    starterCode: `function isValid(s) {\n  const stack = [];\n  const pairs = { ")": "(", "}": "{", "]": "[" };\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}`,
    hint: "Push opening brackets onto a stack and match closing brackets against the top element.",
    expectedTokens: ["stack", "push", "pop"],
  },
  {
    id: "lc-array-1",
    lcNumber: "LC 1",
    title: "Two Sum",
    topic: "Array",
    difficulty: "Easy",
    prompt:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    starterCode: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (map.has(need)) return [map.get(need), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    hint: "Store visited numbers and their indices in a map for O(1) lookup.",
    expectedTokens: ["nums", "target", "return"],
  },
  {
    id: "lc-arraylist-1",
    lcNumber: "LC 118",
    title: "Pascal's Triangle",
    topic: "ArrayList",
    difficulty: "Easy",
    prompt:
      "Given an integer numRows, generate the first numRows of Pascal's triangle using dynamic row lists.",
    starterCode: `function generate(numRows) {\n  const triangle = [];\n  for (let i = 0; i < numRows; i++) {\n    const row = new Array(i + 1).fill(1);\n    for (let j = 1; j < i; j++) {\n      row[j] = triangle[i - 1][j - 1] + triangle[i - 1][j];\n    }\n    triangle.push(row);\n  }\n  return triangle;\n}`,
    hint: "Each inner element is the sum of the two elements directly above it in the previous row.",
    expectedTokens: ["row", "triangle", "return"],
  },
  {
    id: "lc-ll-1",
    lcNumber: "LC 206",
    title: "Reverse Linked List",
    topic: "LinkedList",
    difficulty: "Easy",
    prompt:
      "Given the head of a singly linked list, reverse the list and return the new head.",
    starterCode: `function reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while (curr) {\n    const next = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = next;\n  }\n  return prev;\n}`,
    hint: "Save curr.next before reversing curr.next = prev, then shift prev and curr forward.",
    expectedTokens: ["prev", "curr", "next"],
  },
  {
    id: "lc-dp-1",
    lcNumber: "LC 70",
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    difficulty: "Easy",
    prompt:
      "You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. Find how many distinct ways you can reach the top.",
    starterCode: `function climbStairs(n) {\n  if (n <= 2) return n;\n  let twoBack = 1, oneBack = 2;\n  for (let step = 3; step <= n; step++) {\n    const current = oneBack + twoBack;\n    twoBack = oneBack;\n    oneBack = current;\n  }\n  return oneBack;\n}`,
    hint: "dp[i] = dp[i - 1] + dp[i - 2]; optimize space with two variables.",
    expectedTokens: ["oneback", "twoback", "return"],
  },
  {
    id: "lc-bs-1",
    lcNumber: "LC 852",
    title: "Peak Index in a Mountain Array",
    topic: "Binary Search",
    difficulty: "Medium",
    prompt:
      "Given a mountain array arr, return the index i of the peak element in O(log n) time.",
    starterCode: `function peakIndexInMountainArray(arr) {\n  let low = 0, high = arr.length - 1;\n  while (low < high) {\n    const mid = Math.floor((low + high) / 2);\n    if (arr[mid] < arr[mid + 1]) low = mid + 1;\n    else high = mid;\n  }\n  return low;\n}`,
    hint: "Compare arr[mid] and arr[mid + 1] to move toward the increasing slope.",
    expectedTokens: ["low", "high", "mid"],
  },
  {
    id: "lc-rec-1",
    lcNumber: "LC 509",
    title: "Fibonacci Number",
    topic: "Recursion",
    difficulty: "Easy",
    prompt:
      "Compute F(n) using recursion with memoization where F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2).",
    starterCode: `function fib(n, memo = {}) {\n  if (n <= 1) return n;\n  if (memo[n] !== undefined) return memo[n];\n  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n  return memo[n];\n}`,
    hint: "Define base cases (n <= 1) and cache repeated subproblem results.",
    expectedTokens: ["fib", "memo", "return"],
  },
  {
    id: "lc-queue-1",
    lcNumber: "LC 232",
    title: "Implement Queue using Stacks",
    topic: "Queue",
    difficulty: "Easy",
    prompt:
      "Implement a FIFO queue using two stacks supporting push, pop, peek, and empty.",
    starterCode: `class MyQueue {\n  constructor() {\n    this.inStack = [];\n    this.outStack = [];\n  }\n  push(x) { this.inStack.push(x); }\n  pop() {\n    if (!this.outStack.length) {\n      while (this.inStack.length) this.outStack.push(this.inStack.pop());\n    }\n    return this.outStack.pop();\n  }\n}`,
    hint: "Refill outStack from inStack only when outStack becomes empty.",
    expectedTokens: ["instack", "outstack", "push"],
  },
  {
    id: "lc-str-1",
    lcNumber: "LC 242",
    title: "Valid Anagram",
    topic: "String",
    difficulty: "Easy",
    prompt:
      "Given two strings s and t, return true if t is an anagram of s, otherwise false.",
    starterCode: `function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const freq = {};\n  for (const ch of s) freq[ch] = (freq[ch] || 0) + 1;\n  for (const ch of t) {\n    if (!freq[ch]) return false;\n    freq[ch]--;\n  }\n  return true;\n}`,
    hint: "Verify equal length first, then count characters across both strings.",
    expectedTokens: ["freq", "length", "return"],
  },
  {
    id: "lc-heap-1",
    lcNumber: "LC 215",
    title: "Kth Largest Element in an Array",
    topic: "Heaps",
    difficulty: "Medium",
    prompt:
      "Given an integer array nums and an integer k, return the kth largest element using a min-heap of size k.",
    starterCode: `function findKthLargest(nums, k) {\n  const minHeap = [];\n  for (const x of nums) {\n    minHeap.push(x);\n    minHeap.sort((a, b) => a - b);\n    if (minHeap.length > k) minHeap.shift();\n  }\n  return minHeap[0];\n}`,
    hint: "Keep only the k largest elements in a min-heap; the smallest among them is the answer.",
    expectedTokens: ["minheap", "push", "shift"],
  },
  {
    id: "lc-tree-1",
    lcNumber: "LC 104",
    title: "Maximum Depth of Binary Tree",
    topic: "Tree",
    difficulty: "Easy",
    prompt:
      "Given the root of a binary tree, return its maximum depth.",
    starterCode: `function maxDepth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}`,
    hint: "Return 0 for a null node; otherwise return 1 plus the max depth of left and right subtrees.",
    expectedTokens: ["root", "left", "right"],
  },
  {
    id: "lc-graph-1",
    lcNumber: "LC 200",
    title: "Number of Islands",
    topic: "Graphs",
    difficulty: "Medium",
    prompt:
      "Given a 2D grid of '1' (land) and '0' (water), count the number of islands using DFS or BFS.",
    starterCode: `function numIslands(grid) {\n  if (!grid.length) return 0;\n  let islands = 0;\n  function dfs(r, c) {\n    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] !== "1") return;\n    grid[r][c] = "0";\n    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n  }\n  for (let r = 0; r < grid.length; r++) {\n    for (let c = 0; c < grid[0].length; c++) {\n      if (grid[r][c] === "1") { islands++; dfs(r, c); }\n    }\n  }\n  return islands;\n}`,
    hint: "Run DFS/BFS from each unvisited '1' to mark the entire connected island as visited.",
    expectedTokens: ["dfs", "grid", "islands"],
  },
];

function readStoredSolvedIds() {
  try {
    const raw = localStorage.getItem(SOLVED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredDrafts() {
  try {
    const raw = localStorage.getItem(DRAFTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export default function LeetCodeSection({ onBack }) {
  const firstProblem = LEETCODE_PROBLEMS[0];
  const initialDrafts = readStoredDrafts();

  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedId, setSelectedId] = useState(firstProblem.id);
  const [draftCodes, setDraftCodes] = useState(initialDrafts);
  const [code, setCode] = useState(initialDrafts[firstProblem.id] ?? firstProblem.starterCode);
  const [showHint, setShowHint] = useState(false);
  const [solvedIds, setSolvedIds] = useState(readStoredSolvedIds);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(SOLVED_STORAGE_KEY, JSON.stringify(solvedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [solvedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(draftCodes));
    } catch {
      // Ignore storage quota errors
    }
  }, [draftCodes]);

  const problems = useMemo(() => {
    if (selectedTopic === "All") return LEETCODE_PROBLEMS;
    return LEETCODE_PROBLEMS.filter((p) => p.topic === selectedTopic);
  }, [selectedTopic]);

  const current =
    problems.find((p) => p.id === selectedId) || problems[0] || firstProblem;

  const handleSelectProblem = (prob) => {
    setSelectedId(prob.id);
    setCode(draftCodes[prob.id] ?? prob.starterCode);
    setShowHint(false);
    setStatusMsg(null);
  };

  const handleTopicChange = (topic) => {
    setSelectedTopic(topic);
    setShowHint(false);
    setStatusMsg(null);
    const firstMatch =
      topic === "All"
        ? firstProblem
        : LEETCODE_PROBLEMS.find((p) => p.topic === topic);
    if (firstMatch) handleSelectProblem(firstMatch);
  };

  const handleCodeChange = (nextCode) => {
    setCode(nextCode);
    setDraftCodes((prev) => ({ ...prev, [current.id]: nextCode }));
  };

  const handleCheckSolution = () => {
    const trimmed = code.trim();
    if (!trimmed) {
      setStatusMsg({ ok: false, text: "Please write your solution before checking." });
      return;
    }

    const lower = trimmed.toLowerCase();
    const hits = current.expectedTokens.filter((t) => lower.includes(t)).length;
    const passed = hits >= 2 && trimmed.length >= 25;

    if (passed && !solvedIds.includes(current.id)) {
      setSolvedIds((prev) => [...prev, current.id]);
    }

    setStatusMsg({
      ok: passed,
      text: passed
        ? `Solution check passed (${hits}/${current.expectedTokens.length} core constructs). Marked solved & saved!`
        : `Incomplete logic (${hits}/${current.expectedTokens.length} core constructs). Try the hint if stuck.`,
    });
  };

  return (
    <div className="lc-page-wrapper">
      <div className="lc-header-row">
        <div>
          <h1 className="lc-title">LeetCode Section</h1>
          <p className="lc-subtitle">
            Practice topic-wise LeetCode questions across Stack, Array, ArrayList, LinkedList, Dynamic Programming, Binary Search, Recursion, Queue, String, Heaps, Tree, and Graphs.
          </p>
        </div>

        <div className="lc-header-actions">
          <span className="lc-solved-badge">
            Solved: {solvedIds.length} / {LEETCODE_PROBLEMS.length}
          </span>
          <button type="button" className="lc-secondary-btn" onClick={onBack}>
            ← Back
          </button>
        </div>
      </div>

      <div className="lc-card lc-topic-bar">
        <div className="lc-topic-list">
          <button
            type="button"
            className={`lc-topic-btn ${selectedTopic === "All" ? "active" : ""}`}
            onClick={() => handleTopicChange("All")}
          >
            All Topics ({TOPICS.length})
          </button>

          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`lc-topic-btn ${selectedTopic === topic ? "active" : ""}`}
              onClick={() => handleTopicChange(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="lc-main-grid">
        <div className="lc-card lc-list-card">
          <h2 className="lc-list-heading">
            {selectedTopic === "All" ? "All LeetCode Questions" : `${selectedTopic} Questions`} ({problems.length})
          </h2>

          <div className="lc-problem-list">
            {problems.map((prob) => {
              const active = prob.id === current.id;
              const done = solvedIds.includes(prob.id);
              return (
                <button
                  key={prob.id}
                  type="button"
                  className={`lc-problem-item ${active ? "active" : ""}`}
                  onClick={() => handleSelectProblem(prob)}
                >
                  <div>
                    <div className="lc-prob-title">
                      {done ? "✓ " : ""}
                      {prob.lcNumber} • {prob.title}
                    </div>
                    <div className="lc-prob-topic">{prob.topic}</div>
                  </div>
                  <span className="lc-diff-pill">{prob.difficulty}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lc-card lc-workspace-card">
          <div className="lc-workspace-top">
            <div>
              <h2 className="lc-prob-heading">
                {current.lcNumber} — {current.title}
              </h2>
              <p className="lc-prob-sub">
                Topic: <strong>{current.topic}</strong> • {current.difficulty}
              </p>
            </div>

            <button
              type="button"
              className="lc-secondary-btn"
              onClick={() => setShowHint((prev) => !prev)}
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          <div className="lc-prompt-box">{current.prompt}</div>

          {showHint && (
            <div className="lc-hint-box">
              <strong>Hint:</strong> {current.hint}
            </div>
          )}

          <div className="lc-editor-wrap">
            <label htmlFor="lc-solution-editor" className="lc-editor-label">
              Your Solution
            </label>
            <textarea
              id="lc-solution-editor"
              className="lc-code-textarea"
              rows={10}
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
            />
          </div>

          <div className="lc-action-row">
            <button type="button" className="lc-primary-btn" onClick={handleCheckSolution}>
              Check Solution
            </button>
            <button
              type="button"
              className="lc-secondary-btn"
              onClick={() => {
                handleCodeChange(current.starterCode);
                setStatusMsg(null);
              }}
            >
              Reset
            </button>
          </div>

          {statusMsg && (
            <div className={`lc-status-box ${statusMsg.ok ? "success" : "warn"}`}>
              {statusMsg.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}