const form = document.querySelector("#assessmentForm");
const scoreValue = document.querySelector("#scoreValue");
const scoreLevel = document.querySelector("#scoreLevel");
const scoreBar = document.querySelector("#scoreBar");

const controlsByThreat = {
  "Prompt injection": [
    "Validate and sanitize inputs",
    "Restrict model tool access",
    "Log and monitor override attempts"
  ],
  "Data leakage": [
    "Apply data loss prevention controls",
    "Minimize model context exposure",
    "Audit retrieval and output policies"
  ],
  "Model theft": [
    "Rate-limit model endpoints",
    "Detect extraction query patterns",
    "Protect model weights and APIs"
  ],
  "Unauthorized access": [
    "Enforce least-privilege access",
    "Require MFA for privileged users",
    "Review authentication logs"
  ],
  "Data poisoning": [
    "Validate training data sources",
    "Add outlier and drift detection",
    "Maintain a clean training checkpoint"
  ]
};

function renderAssessment() {
  const asset = document.querySelector("#asset").value.trim() || "Unassigned asset";
  const threat = document.querySelector("#threat").value;
  const impact = Number(document.querySelector("#impact").value);
  const likelihood = Number(document.querySelector("#likelihood").value);
  const required = document.querySelector("#mitigationRequired").value === "true";

  const score = impact * likelihood;
  let level = "LOW";
  let color = "#1f6f5c";

  if (score >= 12) {
    level = "CRITICAL";
    color = "#9e3f38";
  } else if (score >= 9) {
    level = "HIGH";
    color = "#b44d45";
  } else if (score >= 4) {
    level = "MEDIUM";
    color = "#c78729";
  }

  scoreValue.textContent = score;
  scoreLevel.textContent = level;
  scoreLevel.style.color = color;
  scoreBar.style.width = `${Math.min(score / 16 * 100, 100)}%`;
  scoreBar.style.background = color;

  document.querySelector("#assetResult").textContent = asset;
  document.querySelector("#threatResult").textContent = threat;
  document.querySelector("#statusResult").textContent = required
    ? "Mitigation required"
    : "Monitor only";

  document.querySelector("#controlsList").innerHTML = controlsByThreat[threat]
    .map(control => `<li>${control}</li>`)
    .join("");

  const confidence = required ? 92 : 78;
  document.querySelector("#confidenceValue").textContent = `${confidence}%`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  renderAssessment();
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    document.querySelector("#asset").value = "Customer Chatbot";
    document.querySelector("#assetId").value = "AI-101";
    document.querySelector("#context").value = "";
    renderAssessment();
  }, 0);
});

renderAssessment();

const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatMessages = document.querySelector("#chatMessages");

function addChatMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `chat-message ${sender}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function answerRiskQuestion(question) {
  const lower = question.toLowerCase();
  const threat = document.querySelector("#threat").value;
  const asset = document.querySelector("#asset").value.trim() || "this AI asset";

  if (lower.includes("prompt") || lower.includes("injection")) {
    return `For ${asset}, validate inputs, separate instructions from data, restrict tools, and log override attempts.`;
  }
  if (lower.includes("data") || lower.includes("leak")) {
    return "Use least-privilege retrieval, minimize sensitive context, redact outputs, and enable data-loss monitoring.";
  }
  if (lower.includes("risk") || lower.includes("assess")) {
    return `The current ${threat} assessment is score ${scoreValue.textContent} (${scoreLevel.textContent}). Review the recommended controls and record mitigation ownership.`;
  }
  return `For ${threat}, prioritize input validation, least privilege, audit logging, and a monitored rollback plan.`;
}

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  addChatMessage(question, "user");
  chatInput.value = "";
  setTimeout(() => addChatMessage(answerRiskQuestion(question), "bot"), 180);
});
