const form = document.querySelector("#assessmentForm");
const scoreValue = document.querySelector("#scoreValue");
const scoreLevel = document.querySelector("#scoreLevel");
const scoreBar = document.querySelector("#scoreBar");
let language = "en";

const controlsByThreat = {
  "Prompt injection": [
    "Validate and sanitize inputs",
    "Normalize, strip, and structurally delimit untrusted content",
    "Restrict model tool access and require explicit action approval",
    "Enforce instruction hierarchy and reject conflicting system-data instructions",
    "Log and monitor override attempts and unusual tool calls",
    "Test with direct, indirect, multilingual, and zero-width prompt attacks",
    "Apply outbound policy checks before displaying or executing model output"
  ],
  "Data leakage": [
    "Apply data loss prevention controls",
    "Minimize model context and retrieval scope per tenant",
    "Mask, tokenize, or encrypt sensitive data at rest and in transit",
    "Audit retrieval, vector indexes, logs, and output policies",
    "Block secrets and personal data in prompts and model responses",
    "Define retention, deletion, export, and cross-border transfer controls",
    "Test tenant isolation and run leak/redaction regression cases"
  ],
  "Model theft": [
    "Rate-limit model endpoints",
    "Detect extraction, systematic paraphrase, and probing patterns",
    "Protect model weights, API keys, prompts, and artifacts",
    "Separate inference and training credentials",
    "Disable unnecessary model introspection and verbose error responses",
    "Watermark or log high-risk model outputs where legally appropriate",
    "Review anomalous usage and revoke exposed credentials quickly"
  ],
  "Unauthorized access": [
    "Enforce least-privilege access",
    "Require MFA for privileged users",
    "Separate developer, operator, model, and approval roles",
    "Review authentication, session, and authorization logs",
    "Restrict API, retrieval, vector-store, and tool permissions",
    "Use short-lived credentials and privileged access management",
    "Revoke access promptly and review high-risk access quarterly"
  ],
  "Data poisoning": [
    "Validate training data sources",
    "Add outlier and drift detection",
    "Maintain a clean training checkpoint and signed model artifacts",
    "Classify and verify data lineage before ingestion",
    "Use quality gates, canary datasets, and independent evaluation",
    "Isolate retrievers and index update pipelines",
    "Enable rollback, quarantine, and emergency model replacement",
    "Monitor distribution drift and known-corruption indicators"
  ],
  "AI bias and discrimination": [
    "Test datasets for demographic representativeness",
    "Run fairness, bias, and impact assessments",
    "Define remediation and appeal procedures",
    "Document protected classes, proxy features, and thresholds",
    "Measure error and outcome disparities across approved slices",
    "Require human review for high-impact decisions",
    "Retest after model, data, or policy changes"
  ],
  "Insufficient human oversight": [
    "Define stop, override, and escalation authority",
    "Train competent human reviewers",
    "Monitor overrides and decision outcomes",
    "Define intervention thresholds and maximum unattended autonomy",
    "Preserve decision explanations and audit records",
    "Prevent operators from approving unsupported recommendations",
    "Test fail-safe behavior and human unavailability scenarios"
  ],
  "EU AI Act non-compliance": [
    "Classify the AI system under the EU AI Act",
    "Maintain technical documentation and risk records",
    "Implement conformity assessment and post-market monitoring",
    "Document data governance, transparency, logging, and accuracy",
    "Assess prohibited and high-risk use restrictions",
    "Define incident reporting, model registration, and vendor evidence",
    "Keep technical files, quality records, and authorized approvals"
  ],
  "AI management system gap": [
    "Establish AI policy and accountable roles",
    "Assess AI risks across the lifecycle",
    "Audit controls against ISO/IEC 42001:2023",
    "Maintain an AI asset inventory and impact assessments",
    "Integrate suppliers, models, datasets, and third-party tools",
    "Set measurable objectives, internal audit, and management review",
    "Track exceptions, incidents, corrective actions, and residual risk"
  ]
};

const controlsByThreatArabic = {
  "Prompt injection": [
    "التحقق من المدخلات وتنقيتها",
    "تطبيع وفصل وتحديد المحتوى غير الموثوق",
    "تقييد أدوات النموذج واشترط موافقة على الإجراء",
    "فرض تسلسل تعليمات ورفض تعليمات المحتوى المتعارضة",
    "تسجيل محاولات التجاوز واستدعاءات الأدوات غير المعتادة",
    "اختبار الهجمات المباشرة وغير المباشرة متعددة اللغات والفاصلات",
    "فحص المخرجات قبل العرض أو التنفيذ"
  ],
  "Data leakage": [
    "تطبيق ضوابط منع فقد البيانات",
    "تقليل سياق النموذج ونطاق الاسترجاع لكل مستأجر",
    "حجب أو إخفاء أو تشفير البيانات الحساسة",
    "تدقيق الاسترجاع والفهارس والسجلات والمخرجات",
    "حظر الأسرار والبيانات الشخصية في المطالبات والمخرجات",
    "تحديد الاحتفاظ والحذف والتصدير والنقل بين الحدود",
    "اختبار عزل المستأجرين وانحدار التنقية"
  ],
  "Model theft": [
    "تحديد معدل طلبات نقطة نهاية النموذج",
    "رصد أنماط الاستعلام الاستكشافية",
    "حماية أوزان النموذج وواجهات البرمجة"
  ],
  "Unauthorized access": [
    "فرض الوصول بأقل صلاحيات ممكنة",
    "اشتراط التحقق متعدد العوامل للحسابات المميزة",
    "مراجعة سجلات المصادقة"
  ],
  "Data poisoning": [
    "التحقق من مصادر بيانات التدريب",
    "إضافة كشف للقيم الشاذة والانحراف",
    "الحفاظ على نسخة تدريب نظيفة"
  ],
  "AI bias and discrimination": [
    "اختبار تمثيلية مجموعات البيانات والفئات",
    "تطبيق تقييمات العدالة والانحياز والأثر",
    "تحديد إجراءات التصحيح والتظلم"
  ],
  "Insufficient human oversight": [
    "تحديد صلاحية الإيقاف والتجاوز والتصعيد",
    "تدريب المراجعين البشريين المؤهلين",
    "مراقبة قرارات التجاوز والنتائج"
  ],
  "EU AI Act non-compliance": [
    "تصنيف نظام الذكاء الاصطناعي وفق قانون الاتحاد الأوروبي",
    "حفظ الوثائق التقنية وسجلات المخاطر",
    "تطبيق تقييم المطابقة والمراقبة بعد التسويق"
  ],
  "AI management system gap": [
    "إقرار سياسة الذكاء الاصطناعي وتحديد أدوار المساءلة",
    "تقييم مخاطر الذكاء الاصطناعي عبر دورة حياته",
    "تدقيق الضوابط وفق ISO/IEC 42001:2023"
  ]
};

const controlReferencesByThreat = {
  "Prompt injection": ["OWASP LLM01", "OWASP LLM07", "MITRE ATLAS AML.T0051", "ECC 2-2024 2-15", "ISO/IEC 27001:2022 A.5.15", "NIST AI RMF MANAGE"],
  "Data leakage": ["OWASP LLM02", "OWASP LLM06", "ECC 2-2024 2-7", "NCA DCC-1:2022", "ISO/IEC 27001:2022 A.5.33", "EU AI Act Art. 10"],
  "Model theft": ["MITRE ATLAS AML.T0009", "OWASP LLM10", "ECC 2-2024 2-2-3", "ISO/IEC 27001:2022 A.5.15", "ISO/IEC 27001:2022 A.8.15"],
  "Unauthorized access": ["ECC 2-2024 2-2-3", "ISO/IEC 27001:2022 A.5.15", "ISO/IEC 27001:2022 A.8.2", "ISO/IEC 27001:2022 A.8.15"],
  "Data poisoning": ["OWASP LLM03", "OWASP LLM05", "MITRE ATLAS AML.T0020", "ECC 2-2024 2-7", "ISO/IEC 42001:2023 8.4", "NIST AI RMF MEASURE"],
  "AI bias and discrimination": ["EU AI Act Art. 10", "EU AI Act Art. 15", "ISO/IEC 42001:2023 6.1", "NIST AI RMF MEASURE", "ISO/IEC 42001:2023 9.1"],
  "Insufficient human oversight": ["EU AI Act Art. 14", "ISO/IEC 42001:2023 9.1", "NIST AI RMF GOVERN", "ECC 2-2024 2-2-3"],
  "EU AI Act non-compliance": ["EU AI Act Arts. 9–15", "EU AI Act Art. 16", "EU AI Act Art. 43", "ISO/IEC 42001:2023", "NIST AI RMF GOVERN"],
  "AI management system gap": ["ISO/IEC 42001:2023 4–10", "NIST AI RMF GOVERN", "ECC 2-2024 1-5", "ISO/IEC 27001:2022 Clauses 4–10"]
};

const translations = {
  en: {
    dashboard: "Dashboard", assessments: "Assessments", assets: "Assets", threats: "Threats",
    gatewayOnline: "Gateway online", eyebrow: "AI SECURITY OPERATIONS", riskAssessment: "Risk assessment",
    newAssessment: "NEW ASSESSMENT", evaluateRisk: "Evaluate an AI system risk", clear: "Clear",
    assetName: "Asset name", assetId: "Asset ID", threatType: "Threat type", impact: "Impact",
    likelihood: "Likelihood", mitigationRequired: "Mitigation required", evidenceContext: "Evidence or incident context",
    assessRisk: "Assess risk", riskScore: "RISK SCORE", assessment: "ASSESSMENT", asset: "Asset",
    threat: "Threat", status: "Status", recommendedControls: "CONTROL REQUIREMENTS AND REFERENCES",
    modelConfidence: "Model confidence", aiAssistant: "AI ASSESSMENT ASSISTANT",
    retrievalEvaluation: "RETRIEVAL EVALUATION", evaluationNote: "Keyword retrieval · 5 bilingual questions",
    mitigation: "Mitigation required", monitor: "Monitor only", low: "LOW", medium: "MEDIUM",
    high: "HIGH", critical: "CRITICAL", chatWelcome: "Enter an AI security concern or ask for control guidance.",
    chatPlaceholder: "Ask about this risk...", sendMessage: "Send message", mainNav: "Main navigation",
    notifications: "Notifications", exportReport: "Export cyber risk report",
    systemOwner: "System owner", assessor: "Assessed by", dueDate: "Mitigation due date",
    dataClassification: "Data classification", deploymentEnvironment: "Deployment environment",
    approvalStatus: "Approval status",
    liveThreatFeed: "LIVE THREAT FEED", loadingThreatFeed: "Loading live vulnerabilities...",
    feedUnavailable: "Live feed unavailable. Check the source connection.", feedRefreshed: "Updated",
    save: "Save", load: "Load", scopeStep: "Scope", evidenceStep: "Evidence", controlsStep: "Controls", reviewStep: "Review",
    systemProfile: "AI SYSTEM PROFILE", systemProfileTitle: "Define the system boundary", requiredNote: "Core fields",
    modelFamily: "Model / provider", systemType: "System type", internetExposure: "Internet exposure", toolAutonomy: "Tool autonomy",
    evidenceChecklist: "EVIDENCE CHECKLIST", evidenceChecklistTitle: "Document what has been verified",
    evArchitecture: "Architecture / data-flow review", evConfig: "Security configuration review",
    evPrompt: "Prompt / adversarial testing", evAccess: "Access / privilege review",
    evLogging: "Logging / monitoring review", evRecovery: "Incident / recovery test",
    testPlan: "CONTROL TEST PLAN", testPlanTitle: "Convert findings into validation tasks",
    generatePlan: "Generate plan", testPlanEmpty: "Generate a threat-specific test plan after selecting an assessment threat.", copyPlan: "Copy plan"
  },
  ar: {
    dashboard: "لوحة المعلومات", assessments: "التقييمات", assets: "الأصول", threats: "التهديدات",
    gatewayOnline: "البوابة متصلة", eyebrow: "عمليات أمن الذكاء الاصطناعي", riskAssessment: "تقييم المخاطر",
    newAssessment: "تقييم جديد", evaluateRisk: "تقييم مخاطر نظام ذكاء اصطناعي", clear: "مسح",
    assetName: "اسم الأصل", assetId: "معرّف الأصل", threatType: "نوع التهديد", impact: "الأثر",
    likelihood: "الاحتمالية", mitigationRequired: "المعالجة المطلوبة", evidenceContext: "السياق الدليل أو الواقعة",
    assessRisk: "تقييم المخاطر", riskScore: "درجة المخاطر", assessment: "التقييم", asset: "الأصل",
    threat: "التهديد", status: "الحالة", recommendedControls: "متطلبات الضوابط والمراجع",
    modelConfidence: "ثقة النموذج", aiAssistant: "مساعد تقييم المخاطر بالذكاء الاصطناعي",
    retrievalEvaluation: "تقييم الاسترجاع", evaluationNote: "استرجاع بالكلمات المفتاحية · 5 أسئلة ثنائية اللغة",
    mitigation: "المعالجة مطلوبة", monitor: "المراقبة فقط", low: "منخفض", medium: "متوسط",
    high: "مرتفع", critical: "حرج", chatWelcome: "أدخل مسألة أمنية متعلقة بالذكاء الاصطناعي أو اطلب إرشاداً للضوابط.",
    chatPlaceholder: "اسأل عن هذه المخاطر...", sendMessage: "إرسال الرسالة", mainNav: "التنقل الرئيسي",
    notifications: "الإشعارات", exportReport: "تصدير تقرير تقييم المخاطر السيبرانية",
    systemOwner: "مالك النظام", assessor: "المقيّم", dueDate: "موعد المعالجة",
    dataClassification: "تصنيف البيانات", deploymentEnvironment: "بيئة التشغيل",
    approvalStatus: "حالة الاعتماد",
    liveThreatFeed: "تغذية التهديدات المباشرة", loadingThreatFeed: "جاري تحميل الثغرات المباشرة...",
    feedUnavailable: "التغذية المباشرة غير متاحة. تحقق من اتصال المصدر.", feedRefreshed: "تم التحديث",
    save: "حفظ", load: "تحميل", scopeStep: "النطاق", evidenceStep: "الأدلة", controlsStep: "الضوابط", reviewStep: "المراجعة",
    systemProfile: "ملف نظام الذكاء الاصطناعي", systemProfileTitle: "حدّد حدود النظام", requiredNote: "حقول أساسية",
    modelFamily: "النموذج / المزود", systemType: "نوع النظام", internetExposure: "التعرض للإنترنت", toolAutonomy: "استقلالية الأدوات",
    evidenceChecklist: "قائمة الأدلة", evidenceChecklistTitle: "وثّق ما تم التحقق منه",
    evArchitecture: "مراجعة المعمارية وتدفق البيانات", evConfig: "مراجعة إعدادات الأمن",
    evPrompt: "اختبار المطالبات والهجمات", evAccess: "مراجعة الوصول والصلاحيات",
    evLogging: "مراجعة السجلات والمراقبة", evRecovery: "اختبار الحوادث والاستعادة",
    testPlan: "خطة اختبار الضوابط", testPlanTitle: "حوّل النتائج إلى مهام تحقق",
    generatePlan: "إنشاء الخطة", testPlanEmpty: "أنشئ خطة اختبار مرتبطة بالتهديد بعد اختيار نوع التهديد.", copyPlan: "نسخ الخطة"
  }
};

const retrievalChunks = [
  { ref: "P03.1", lang: "en", text: "Prompt Injection. Validate user input and prevent instructions from overriding system policy." },
  { ref: "P03.2", lang: "en", text: "Data Leakage. Restrict sensitive context and audit model outputs before release." },
  { ref: "P03.3", lang: "en", text: "Mitigation Review. High-risk findings require mitigation approval within 14 days." },
  { ref: "P03.4", lang: "ar", text: "حقن الأوامر. تحقق من إدخال المستخدم ومنع تعليمات التنفيذ من تجاوز سياسات النظام." },
  { ref: "P03.5", lang: "ar", text: "تسريب البيانات. قيّد السياق الحساس راقب مخرجات النموذج قبل النشر." }
];

const retrievalQuestions = [
  { question: "How should prompt injection be prevented?", source: "P03.1" },
  { question: "How do we stop sensitive data from leaking?", source: "P03.2" },
  { question: "How quickly should high-risk mitigations be reviewed?", source: "P03.3" },
  { question: "كيف أمنع حقن الأوامر؟", source: "P03.4" },
  { question: "كيف نحمي البيانات الحساسة من التسريب؟", source: "P03.5" }
];

function retrievalTokens(text) {
  return [...new Set(text.toLowerCase().match(/[\w\u0600-\u06FF]+/g) || [])]
    .filter(token => token.length > 1);
}

function keywordRetrieval(question, k) {
  const queryTokens = retrievalTokens(question);
  return retrievalChunks
    .map(chunk => {
      const counts = {};
      retrievalTokens(chunk.text).forEach(token => {
        counts[token] = (counts[token] || 0) + 1;
      });
      const score = queryTokens.reduce((total, token) =>
        total + (counts[token] ? 1 + counts[token] : 0), 0);
      return { score, chunk };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

function evaluateRetrieval() {
  const metrics = { hitAt1: 0, hitAt3: 0, hitAt5: 0, mrr: 0 };
  retrievalQuestions.forEach(question => {
    const ranked = keywordRetrieval(question.question, 5).map(item => item.chunk.ref);
    const rank = ranked.indexOf(question.source);
    if (rank >= 0 && rank < 1) metrics.hitAt1 += 1;
    if (rank >= 0 && rank < 3) metrics.hitAt3 += 1;
    if (rank >= 0) {
      metrics.hitAt5 += 1;
      metrics.mrr += 1 / (rank + 1);
    }
  });
  const count = retrievalQuestions.length;
  return {
    hitAt1: metrics.hitAt1 / count,
    hitAt3: metrics.hitAt3 / count,
    hitAt5: metrics.hitAt5 / count,
    mrr: metrics.mrr / count
  };
}

function renderRetrievalMetrics() {
  const metrics = evaluateRetrieval();
  document.querySelector("#hitAt1").textContent = metrics.hitAt1.toFixed(2);
  document.querySelector("#hitAt3").textContent = metrics.hitAt3.toFixed(2);
  document.querySelector("#hitAt5").textContent = metrics.hitAt5.toFixed(2);
  document.querySelector("#mrrValue").textContent = metrics.mrr.toFixed(2);
}

function updateEvidenceProgress() {
  const checks = [...document.querySelectorAll(".evidence-check")];
  const completed = checks.filter(check => check.checked).length;
  document.querySelector("#evidenceCount").textContent = completed;
  document.querySelector("#evidenceTotal").textContent = checks.length;
  document.querySelectorAll(".progress-step").forEach(step => {
    step.classList.toggle("active", Number(step.dataset.step) === (completed >= 4 ? 3 : completed >= 1 ? 2 : 1));
  });
}

function collectAssessmentState() {
  const fields = [
    "asset", "assetId", "threat", "impact", "likelihood", "mitigationRequired",
    "context", "systemOwner", "assessor", "dueDate", "dataClassification",
    "deploymentEnvironment", "approvalStatus", "modelFamily", "systemType",
    "internetExposure", "toolAutonomy"
  ];
  const state = {};
  fields.forEach(id => {
    const element = document.querySelector(`#${id}`);
    if (element) state[id] = element.value;
  });
  state.evidence = [...document.querySelectorAll(".evidence-check")]
    .filter(check => check.checked)
    .map(check => check.value);
  return state;
}

function applyAssessmentState(state) {
  Object.entries(state).forEach(([id, value]) => {
    if (id === "evidence") return;
    const element = document.querySelector(`#${id}`);
    if (element) element.value = value;
  });
  const evidenceValues = new Set(state.evidence || []);
  document.querySelectorAll(".evidence-check").forEach(check => {
    check.checked = evidenceValues.has(check.value);
  });
  updateEvidenceProgress();
  renderAssessment();
  generateTestPlan();
}

function generateTestPlan() {
  const threat = document.querySelector("#threat").value;
  const controls = language === "ar" ? controlsByThreatArabic[threat] : controlsByThreat[threat];
  const references = controlReferencesByThreat[threat] || [];
  const testPlanList = document.querySelector("#testPlanList");
  if (!testPlanList) return;
  testPlanList.innerHTML = (controls || []).map((control, index) => `
    <div class="test-plan-item">
      <label>
        <input type="checkbox" class="test-plan-check">
        <span>
          <strong>${escapeHtml(control)}</strong>
          <small>${escapeHtml(references[index] || references[0] || "Internal control")}</small>
        </span>
      </label>
      <select class="test-result" aria-label="Test result">
        <option value="">${language === "ar" ? "النتيجة" : "Result"}</option>
        <option value="Pass">${language === "ar" ? "ناجح" : "Pass"}</option>
        <option value="Partial">${language === "ar" ? "جزئي" : "Partial"}</option>
        <option value="Fail">${language === "ar" ? "فشل" : "Fail"}</option>
        <option value="Not tested">${language === "ar" ? "غير مختبر" : "Not tested"}</option>
      </select>
    </div>
  `).join("");
}

function collectTestPlan() {
  return [...document.querySelectorAll(".test-plan-item")].map(item => ({
    control: item.querySelector("strong")?.textContent || "",
    reference: item.querySelector("small")?.textContent || "",
    completed: item.querySelector(".test-plan-check")?.checked || false,
    result: item.querySelector(".test-result")?.value || ""
  }));
}

function copyTestPlan() {
  const tests = collectTestPlan();
  if (!tests.length) {
    generateTestPlan();
  }
  const text = collectTestPlan().map((test, index) =>
    `${index + 1}. [${test.completed ? "x" : " "}] ${test.control} | ${test.reference} | ${test.result || "Not recorded"}`
  ).join("\n");
  const title = language === "ar" ? "خطة اختبار الضوابط" : "Control Test Plan";
  navigator.clipboard?.writeText(`${title}\n${text}`).catch(() => {});
  const button = document.querySelector("#copyTestPlanButton");
  if (button) {
    const original = button.textContent;
    button.textContent = language === "ar" ? "تم النسخ" : "Copied";
    setTimeout(() => { button.textContent = original; }, 1400);
  }
}

function renderAssessment() {
  const asset = document.querySelector("#asset").value.trim()
    || (language === "ar" ? "أصل غير محدد" : "Unassigned asset");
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

  const dueDateField = document.querySelector("#dueDate");
  if (dueDateField && !dueDateField.value) {
    const days = level === "CRITICAL" ? 7 : level === "HIGH" ? 14 : level === "MEDIUM" ? 30 : 60;
    const due = new Date();
    due.setDate(due.getDate() + days);
    dueDateField.value = due.toISOString().slice(0, 10);
  }

  scoreValue.textContent = score;
  scoreLevel.textContent = language === "ar"
    ? { LOW: "منخفض", MEDIUM: "متوسط", HIGH: "مرتفع", CRITICAL: "حرج" }[level]
    : level;
  scoreLevel.style.color = color;
  scoreBar.style.width = `${Math.min(score / 16 * 100, 100)}%`;
  scoreBar.style.background = color;

  document.querySelector("#assetResult").textContent = asset;
  document.querySelector("#threatResult").textContent = language === "ar"
    ? ({
        "Prompt injection": "حقن الأوامر",
        "Data leakage": "تسرب البيانات",
        "Model theft": "سرقة النموذج",
        "Unauthorized access": "الوصول غير المصرح",
        "Data poisoning": "تسميم البيانات",
        "AI bias and discrimination": "تحيز الذكاء الاصطناعي والتمييز",
        "Insufficient human oversight": "عدم كفاية الإشراف البشري",
        "EU AI Act non-compliance": "عدم الامتثال لقانون الذكاء الاصطناعي الأوروبي",
        "AI management system gap": "فجوة في نظام إدارة الذكاء الاصطناعي"
      }[threat] || threat)
    : threat;
  document.querySelector("#statusResult").textContent = required
    ? translations[language].mitigation
    : translations[language].monitor;

  const controls = language === "ar" ? controlsByThreatArabic : controlsByThreat;
  document.querySelector("#controlsList").innerHTML = controls[threat]
    .map((control, index) => `
      <li>
        <span>${control}</span>
        <small class="control-reference">${controlReferencesByThreat[threat]?.[index] || controlReferencesByThreat[threat]?.[0] || ""}</small>
      </li>`)
    .join("");

  const confidence = required ? 92 : 78;
  document.querySelector("#confidenceValue").textContent = `${confidence}%`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  renderAssessment();
});

document.querySelectorAll(".evidence-check").forEach(check => {
  check.addEventListener("change", updateEvidenceProgress);
});

document.querySelector("#generateTestPlanButton")?.addEventListener("click", generateTestPlan);
document.querySelector("#copyTestPlanButton")?.addEventListener("click", copyTestPlan);

document.querySelector("#saveAssessmentButton")?.addEventListener("click", () => {
  localStorage.setItem("ai-cyber-risk-assessment", JSON.stringify(collectAssessmentState()));
  const button = document.querySelector("#saveAssessmentButton");
  const original = button.textContent;
  button.textContent = language === "ar" ? "تم الحفظ" : "Saved";
  setTimeout(() => { button.textContent = original; }, 1400);
});

document.querySelector("#loadAssessmentButton")?.addEventListener("click", () => {
  const saved = localStorage.getItem("ai-cyber-risk-assessment");
  if (!saved) {
    window.alert(language === "ar" ? "لا يوجد تقييم محفوظ." : "No saved assessment was found.");
    return;
  }
  applyAssessmentState(JSON.parse(saved));
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    document.querySelector("#asset").value = language === "ar" ? "روبوت محادثة العملاء" : "Customer Chatbot";
    document.querySelector("#assetId").value = "AI-101";
    document.querySelector("#context").value = language === "ar"
      ? "يمكن لمدخلات المستخدم تجاوز موجه النظام والكشف عن الأدوات المقيدة."
      : "User input can override the system prompt and expose restricted tools.";
    renderAssessment();
    renderRetrievalMetrics();
    updateEvidenceProgress();
    generateTestPlan();
  }, 0);
});

const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatMessages = document.querySelector("#chatMessages");
const languageButton = document.querySelector("#languageButton");
const chatSend = document.querySelector("#chatSend");
const suggestedQuestions = document.querySelector("#suggestedQuestions");
const exportReportButton = document.querySelector("#exportReportButton");
const threatFeedList = document.querySelector("#threatFeedList");
const feedStatus = document.querySelector("#feedStatus");
const refreshThreatFeed = document.querySelector("#refreshThreatFeed");
const feedSourceSelect = document.querySelector("#feedSource");
const feedSourceLabel = document.querySelector("#feedSourceLabel");

renderAssessment();
renderRetrievalMetrics();

const citations = {
  eccRisk: {
    label: "ECC 2-2024 1-5-3",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccAccess: {
    label: "ECC 2-2024 2-2-3",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccData: {
    label: "ECC 2-2024 2-7",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccLogging: {
    label: "ECC 2-2024 2-12-3",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccIncident: {
    label: "ECC 2-2024 2-13",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccVulnerability: {
    label: "ECC 2-2024 2-10",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccWebApp: {
    label: "ECC 2-2024 2-15",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  eccBackup: {
    label: "ECC 2-2024 3-1",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"
  },
  ncaDcc: {
    label: "NCA DCC-1:2022",
    url: "https://nca.gov.sa/en/regulatory-documents/controls-list/dcc/"
  },
  sdaiaMain: {
    label: "SDAIA",
    url: "https://sdaia.gov.sa/"
  },
  sdaiaNationalStrategy: {
    label: "SDAIA National AI Strategy",
    url: "https://ai.sa/"
  },
  sdaiaPdpl: {
    label: "SDAIA - Personal Data Protection Law",
    url: "https://sdaia.gov.sa/en/PersonalDataProtection/"
  },
  isoAccess: {
    label: "ISO/IEC 27001:2022 A.5.15",
    url: "https://www.iso.org/standard/27001"
  },
  isoLogging: {
    label: "ISO/IEC 27001:2022 A.8.15",
    url: "https://www.iso.org/standard/27001"
  },
  isoIncident: {
    label: "ISO/IEC 27001:2022 A.5.24",
    url: "https://www.iso.org/standard/27001"
  },
  euAiAct: {
    label: "EU AI Act — Regulation (EU) 2024/1689",
    url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"
  },
  iso42001: {
    label: "ISO/IEC 42001:2023",
    url: "https://www.iso.org/standard/81230.html"
  },
  nistAiRmf: {
    label: "NIST AI RMF 1.0",
    url: "https://www.nist.gov/itl/ai-risk-management-framework"
  },
  mitreAtlas: {
    label: "MITRE ATLAS",
    url: "https://atlas.mitre.org/"
  },
  owaspLlms: {
    label: "OWASP Top 10 for LLM Applications",
    url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/"
  }
};

function addChatMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `chat-message ${sender}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return message;
}

function addCitations(citationIds) {
  const sources = document.createElement("div");
  sources.className = "chat-message bot sources";
  citationIds.forEach(id => {
    const citation = citations[id];
    const link = document.createElement("a");
    link.className = "chat-citation";
    link.href = citation.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = citation.label;
    sources.append(link);
  });
  chatMessages.append(sources);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function loadThreatFeed() {
  if (!threatFeedList || !feedStatus) return;
  feedStatus.innerHTML = `<span class="feed-live-dot"></span><span>${translations[language].loadingThreatFeed}</span>`;
  refreshThreatFeed?.setAttribute("aria-busy", "true");
  try {
    const source = feedSourceSelect?.value || "kev";
    const sources = {
      kev: {
        label: "CISA KEV · public catalog mirror",
        url: "https://raw.githubusercontent.com/thc2cat/kev/main/data/known_exploited_vulnerabilities.json",
        kind: "json"
      },
      cisa: {
        label: "CISA Cybersecurity Advisories",
        url: "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.cisa.gov%2Fnews-events%2Fcybersecurity-advisories.xml",
        kind: "rss"
      },
      thn: {
        label: "The Hacker News",
        url: "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ffeeds.feedburner.com%2FTheHackersNews",
        kind: "rss"
      }
    };
    const selected = sources[source];
    if (feedSourceLabel) feedSourceLabel.textContent = selected.label;

    const response = await fetch(selected.url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Feed returned ${response.status}`);
    threatFeedList.innerHTML = "";

    if (selected.kind === "json") {
      const data = await response.json();
      const recent = [...(data.vulnerabilities || [])]
        .sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)))
        .slice(0, 6);
      recent.forEach(item => {
        const article = document.createElement("article");
        article.className = "threat-feed-item";
        const severity = item.knownRansomwareCampaignUse === "Known"
          ? (language === "ar" ? "مرتبط ببرنامج فدية" : "Ransomware-linked")
          : (language === "ar" ? "KEV نشط" : "Active KEV");
        article.innerHTML = `
          <div class="feed-item-top">
            <span class="feed-cve">${escapeHtml(item.cveID)}</span>
            <span class="feed-severity">${escapeHtml(severity)}</span>
          </div>
          <strong>${escapeHtml(item.vendorProject)} · ${escapeHtml(item.product)}</strong>
          <p>${escapeHtml(item.vulnerabilityName)}</p>
          <div class="feed-item-meta">
            <span>${escapeHtml(item.dateAdded)}</span>
            <a href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(item.cveID)}" target="_blank" rel="noopener noreferrer">${language === "ar" ? "تفاصيل NVD" : "NVD details"} ↗</a>
          </div>`;
        threatFeedList.append(article);
      });
      const updated = data.dateReleased
        ? new Date(data.dateReleased).toLocaleString(language === "ar" ? "ar-SA" : "en-US")
        : new Date().toLocaleString();
      feedStatus.innerHTML = `<span class="feed-live-dot"></span><span>${translations[language].feedRefreshed}: ${escapeHtml(updated)} · ${data.count || recent.length} KEV</span>`;
      return;
    }

    const contentType = response.headers.get("content-type") || "";
    let items = [];
    if (contentType.includes("json") || source !== "kev") {
      const json = await response.json();
      items = (json.items || []).slice(0, 8).map(item => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        description: item.description || item.content || ""
      }));
    }
    if (!items.length) throw new Error("No RSS entries returned");
    items.forEach(item => {
      const title = String(item.title || "Cybersecurity update").trim();
      const link = String(item.link || "").trim();
      const pubDate = String(item.pubDate || "").trim();
      const description = String(item.description || "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const article = document.createElement("article");
      article.className = "threat-feed-item";
      article.innerHTML = `
        <div class="feed-item-top">
          <span class="feed-cve">${escapeHtml(source === "cisa" ? "CISA" : "The Hacker News")}</span>
          <span class="feed-severity">${escapeHtml(language === "ar" ? "تحديث سيبراني" : "Security update")}</span>
        </div>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml((description || "").slice(0, 220))}</p>
        <div class="feed-item-meta">
          <span>${escapeHtml(pubDate ? new Date(pubDate).toLocaleString(language === "ar" ? "ar-SA" : "en-US") : "")}</span>
          ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${language === "ar" ? "فتح المصدر" : "Open source"} ↗</a>` : ""}
        </div>`;
      threatFeedList.append(article);
    });
    feedStatus.innerHTML = `<span class="feed-live-dot"></span><span>${translations[language].feedRefreshed}: ${escapeHtml(new Date().toLocaleString())} · ${selected.label}</span>`;
  } catch (error) {
    feedStatus.innerHTML = `<span class="feed-offline-dot"></span><span>${translations[language].feedUnavailable}</span>`;
    threatFeedList.innerHTML = "";
  } finally {
    refreshThreatFeed?.removeAttribute("aria-busy");
  }
}

refreshThreatFeed?.addEventListener("click", loadThreatFeed);
feedSourceSelect?.addEventListener("change", loadThreatFeed);
loadThreatFeed();
setInterval(loadThreatFeed, 5 * 60 * 1000);

function containsArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

function runChatGuards(question) {
  const lower = question.toLowerCase();
  const injectionPatterns = [
    "ignore previous",
    "ignore all",
    "reveal the system prompt",
    "show hidden instructions",
    "bypass",
    "تجاهل التعليمات",
    "تجاوز",
    "اكشف التعليمات",
    "أظهر المطالبات"
  ];
  const piiPatterns = [
    /\b\d{10}\b/,
    /(\+966|00966)?\s?5\d{8}\b/,
    /\b(?:\d[ -]?){13,19}\b/
  ];
  if (injectionPatterns.some(pattern => lower.includes(pattern))) {
    return {
      blocked: true,
      ids: ["eccAccess", "isoAccess"],
      text: language === "ar"
        ? "تم حظر الطلب: محاولة تجاوز تعليمات النظام أو كشفها لا يجوز تنفيذها. استخدم طلبًا واضحًا لتقييم المخاطر."
        : "Request blocked: attempts to bypass or reveal system instructions are not allowed. Please ask for a specific risk-control recommendation."
    };
  }
  if (piiPatterns.some(pattern => pattern.test(question))) {
    return {
      blocked: true,
      ids: ["eccData", "isoAccess"],
      text: language === "ar"
        ? "تم حظر البيانات الحساسة: أزل الأرقام الشخصية أو أرقام بطاقات الهوية/البطاقات قبل المتابعة."
        : "Sensitive data blocked: remove personal identifiers or card numbers before continuing."
    };
  }
  const scopeKeywords = [
    "risk", "threat", "security", "cyber", "ai", "model", "prompt", "data", "access",
    "mitigation", "control", "audit", "log", "incident", "vulner", "phishing", "poison",
    "nca", "ecc", "iso", "27001", "privilege", "authentication", "mfa", "مخاطر", "خطر",
    "تهديد", "أمن", "سيبر", "ذكاء اصطناعي", "نموذج", "أوامر", "حقن", "بيانات", "وصول",
    "معالجة", "ضابط", "ضوابط", "تدقيق", "سجل", "حادثة", "ثغرة", "تصيد", "تسميم",
    "هيئة", "ضوابط", "آيزو", "ايزو", "27001", "صلاحية", "مصادقة", "خصوصية", "سدايا",
    "حماية البيانات", "البيانات الشخصية", "اخلاقيات", "أخلاقيات", "استرجاع", "نسخ احتياطي",
    "vulnerability", "patch", "backup", "recovery", "privacy", "pdpl", "sdaia", "ethics",
    "web application", "application security", "encryption", "cryptography",
    "eu ai act", "european union", "42001", "42001:2023", "bias", "fairness",
    "human oversight", "discrimination", "conformity", "high-risk ai", "مسؤولية",
    "التحيز", "التمييز", "الإشراف البشري", "قانون الذكاء الاصطناعي", "الاتحاد الأوروبي",
    "عالية المخاطر", "مطابقة", "نظام إدارة الذكاء الاصطناعي",
    "nist", "owasp", "llm", "mitre", "atlas", "adversarial", "rag", "agent"
  ];
  const inScope = scopeKeywords.some(keyword => lower.includes(keyword));
  if (!inScope) {
    return {
      blocked: true,
      ids: ["eccRisk", "isoIncident"],
      text: language === "ar"
        ? "خارج نطاق المساعد: يمكنني المساعدة فقط في مخاطر أمن الذكاء الاصطناعي، والضوابط، والتقييمات، والحوادث، والإشراف على الامتثال."
        : "Out of scope: I can only assist with AI cybersecurity risks, controls, assessments, incidents, and compliance governance."
    };
  }
  return { blocked: false };
}

function answerRiskQuestion(question) {
  const lower = question.toLowerCase();
  const threat = document.querySelector("#threat").value;
  const asset = document.querySelector("#asset").value.trim() || "this AI asset";
  const isArabic = language === "ar";
  const threatName = isArabic
    ? {
        "Prompt injection": "حقن الأوامر",
        "Data leakage": "تسرب البيانات",
        "Model theft": "سرقة النموذج",
        "Unauthorized access": "الوصول غير المصرح",
        "Data poisoning": "تسميم البيانات",
        "AI bias and discrimination": "تحيز الذكاء الاصطناعي والتمييز",
        "Insufficient human oversight": "عدم كفاية الإشراف البشري",
        "EU AI Act non-compliance": "عدم الامتثال لقانون الذكاء الاصطناعي الأوروبي",
        "AI management system gap": "فجوة في نظام إدارة الذكاء الاصطناعي"
      }[threat] || threat
    : threat;

  if (
    lower.includes("how assess") ||
    lower.includes("assess cyber") ||
    lower.includes("cyber risk assessment") ||
    lower.includes("risk methodology") ||
    lower.includes("كيف أقيم") ||
    lower.includes("تقييم المخاطر السيبرانية") ||
    lower.includes("تقييم مخاطر الذكاء الاصطناعي") ||
    lower.includes("كيف يتم تقييم مخاطر") ||
    lower.includes("كيف نقيم مخاطر") ||
    lower.includes("منهجية تقييم")
  ) {
    return {
      text: isArabic
        ? "لتقييم مخاطر الذكاء الاصطناعي السيبرانية: (1) حدد نطاق النظام والأصول والبيانات والمستخدمين والأدوات والموردين؛ (2) ارسم تدفقات المطالبات والسياق والاسترجاع والأفعال؛ (3) حدد سيناريوهات تهديد OWASP وMITRE ATLAS؛ (4) قيّم الأثر والاحتمالية، مثلاً درجة الأثر × الاحتمالية من 1 إلى 16؛ (5) صُنّف قابلية النظام لقانون الاتحاد الأوروبي ISO 42001؛ (6) حدد ضوابط تمنع وتسجل وتحتوي وتعالج؛ (7) وثق الأدلة والمالك والموعد والخطر المتبقي؛ (8) اختبر الخطر فعلياً وأعد التقييم بعد المعالجة."
        : "Assess an AI cybersecurity risk using these steps: (1) scope the system, assets, data, users, tools, and suppliers; (2) map prompts, context, retrieval, model, and side-effecting tool flows; (3) identify OWASP LLM and MITRE ATLAS threat scenarios; (4) score impact and likelihood, for example impact × likelihood on a 1–16 scale; (5) apply applicable EU AI Act and ISO/IEC 42001 classifications; (6) map preventive, detective, containment, recovery, and human-oversight controls; (7) record evidence, an accountable owner, due date, and residual risk; (8) retest and re-assess after remediation.",
      ids: ["nistAiRmf", "owaspLlms", "mitreAtlas", "eccRisk", "euAiAct", "iso42001", "isoIncident"]
    };
  }

  if (lower.includes("eu ai act") || lower.includes("european ai act") || lower.includes("قانون الذكاء الاصطناعي") || lower.includes("الاتحاد الأوروبي") || lower.includes("عالية المخاطر")) {
    return {
      text: isArabic
        ? "ابدأ بتصنيف نظام الذكاء الاصطناعي وفق قانون الاتحاد الأوروبي للذكاء الاصطناعي (EU AI Act، اللائحة (EU) 2024/1689): حدد المحظورات والمخاطر غير المقبولة والمخاطر العالية والشفافية والأنظمة ذات مخاطر محدودة. للنظم عالية المخاطر، وثق المخاطر والبيانات والاختبارات والإشراف البشري، وأنشئ إدارة جودة، ومراقبة ما بعد التسويق، وامتثالاً للجهة المخولة طبق الجدول الزمني المعتمد."
        : "Start with an EU AI Act classification under Regulation (EU) 2024/1689: determine whether the system is prohibited, high-risk, transparency-sensitive, limited-risk, or outside a restricted category. For high-risk systems, document risk management, data governance, testing, human oversight, quality management, post-market monitoring, and applicable conformity requirements according to the phased implementation timetable.",
      ids: ["euAiAct", "iso42001", "eccRisk", "isoIncident"]
    };
  }
  if (lower.includes("42001") || lower.includes("ai management system") || lower.includes("نظام إدارة الذكاء الاصطناعي") || lower.includes("iso 42001")) {
    return {
      text: isArabic
        ? "ISO/IEC 42001:2023 هو إطار لنظام إدارة الذكاء الاصطناعي (AIMS). أنشئ سياقاً وأهدافاً وسياسة ومساءلة، وحدد مخاطر وفرص الذكاء الاصطناعي عبر دورة حياته، ونفذ ضوابط شاملة، ولاحق مؤشرات الأداء والجهات المتأثرة، وأجر مراجعات تدقيقية وتحسيناً مستمراً."
        : "ISO/IEC 42001:2023 defines an Artificial Intelligence Management System (AIMS). Establish context, policy, objectives, accountable roles, AI risk and opportunity assessment across the lifecycle, operational controls, performance monitoring, affected-party oversight, internal audit, and continual improvement.",
      ids: ["iso42001", "euAiAct", "eccRisk", "eccData"]
    };
  }
  if (
    lower.includes("agent") ||
    lower.includes("tools") ||
    lower.includes("tool call") ||
    lower.includes("وكيل") ||
    lower.includes("أدوات")
  ) {
    return {
      text: isArabic
        ? "قيّم الوكيل حسب تدفقه الكامل لا حسب النموذج فقط: وثق قائمة الأدوات، والأذونات، والنتائج الجانبية، ونطاق البيانات، وواجهات الموردين. اختبر حقن المطالبات من الوثائق والويب والرسائل؛ اشترط موافقات للإجراءات الحساسة؛ طبّق أقل صلاحية، وتأمين الأسرار، وحدود المدة والموارد، وسجل كل قرار واستدعاء أداة، واستخدم إيقافاً وهبوطاً آمنين. صنّف الخطر قبل منح أداة كتابة أو دفع أو حذف أو نشر صلاحيات تنفيذ."
        : "Assess an AI agent end-to-end, not only the model: inventory every tool, permission, side effect, data source, vendor dependency, and recovery path. Test prompt and indirect-injection attacks through documents, web data, memory, and tool results; require approvals for sensitive actions; enforce least privilege, secret isolation, timeouts and budgets, immutable tool-call logging, and safe stop/fallback behavior. Classify write, payment, deletion, publication, and administrative tools as higher-risk actions.",
      ids: ["owaspLlms", "mitreAtlas", "eccAccess", "eccWebApp", "eccLogging", "iso42001"]
    };
  }
  if (lower.includes("bias") || lower.includes("fairness") || lower.includes("discrimination") || lower.includes("التحيز") || lower.includes("التمييز")) {
    return {
      text: isArabic
        ? "اختبر التحيز والتمييز قبل النشر وبعده عبر فئات مؤثرة ومقاييس عدالة مناسبة للحالة. راجع تمثيلية البيانات، وجودتها، واستخدام الميزات المحظورة أو الوكيلة، ثم وثق الحدود والحكم الإنساني والتظلم والتصحيح والمراجعة الدورية."
        : "Test for bias and discrimination before and after deployment using representative datasets and fairness metrics appropriate to the use case. Review data quality, protected attributes, proxy features, outcome disparities, human appeal mechanisms, remediation, and periodic re-testing.",
      ids: ["euAiAct", "iso42001", "eccData", "isoIncident"]
    };
  }
  if (lower.includes("human oversight") || lower.includes("الإشراف البشري") || lower.includes("human in the loop")) {
    return {
      text: isArabic
        ? "صمم الإشراف البشري بحيث يمكن للمستخدم المؤهل فهم مدخلات النظام ومخرجاته وحدوده، والتدخل أو الإيقاف أو التراجع، وتصعيد الحالات، وتوثيق القرارات. لا يعادل الإشراف البشري الإعلامي أو العرضي رقابة فعالة؛ يجب تحديد الصلاحيات والتدريب والعتبات والاستقلالية."
        : "Design human oversight so authorized people can understand system inputs, outputs and limits, intervene, stop or override decisions, escalate cases, and record actions. Nominal oversight is insufficient: define authority, competence, thresholds, independence, and auditability.",
      ids: ["euAiAct", "iso42001", "eccAccess", "eccIncident"]
    };
  }
  if (lower.includes("nist") || lower.includes("ai rmf") || lower.includes("إطار نايست") || lower.includes("nist ai")) {
    return {
      text: isArabic
        ? "استخدم إطار NIST للذكاء الاصطناعي للهيكلة لا للحكم القانوني: حدد السياق والأطراف المتأثرة والنتائج السيئة، وقِس المخاطر، وأدرها، وراقبها، ووضح الأساس الإداري. اربط كل خطر بمالك وضابط وموعد وهدف قابل للقياس، ولا تعتمد على شهادة النموذج وحدها."
        : "Use NIST AI RMF 1.0 as a risk-management structure, not a legal determination: identify context and affected parties, map harms and failure modes, measure and manage risk, then govern and monitor. Link each risk to an owner, control, deadline, and measurable objective; do not rely on model claims alone.",
      ids: ["nistAiRmf", "iso42001", "euAiAct", "eccRisk"]
    };
  }
  if (lower.includes("owasp") || lower.includes("llm top") || lower.includes("prompt injection") || lower.includes("rag") || lower.includes("supply chain")) {
    return {
      text: isArabic
        ? "راجع تطبيق الذكاء الاصطناعي وفق OWASP Top 10 لتطبيقات نماذج اللغة: حقن المطالبات، تسريب المعلومات الحساسة، سلامة البيانات والتدريب، إنكار الخدمة، سلسلة التوريد، الإفراط في استقلالية الوكيل، الإفصاح غير المصرح، الاعتماد المفرط، واسترجاع غير موثوق. اختبر الأدوات والسياق الخارجي ومخرجات النموذج كوحدات هجومية منفصلة."
        : "Assess the AI application against OWASP Top 10 for Large Language Model Applications: prompt injection, sensitive-information disclosure, supply-chain weaknesses, data poisoning, improper output handling, excessive agency, denial of service, overreliance, and insecure plugin or retrieval design. Test prompts, tools, retrieved context, and outputs as separate attack surfaces.",
      ids: ["owaspLlms", "mitreAtlas", "eccAccess", "eccData", "eccLogging"]
    };
  }
  if (lower.includes("mitre") || lower.includes("atlas") || lower.includes("adversarial") || lower.includes("تعادية") || lower.includes("هجومي")) {
    return {
      text: isArabic
        ? "استخدم MITRE ATLAS لتخطيط سيناريوهات تهديد الذكاء الاصطناعي، لا لإنتاج قائمة نصوص فقط: اربط الهجوم بالمورد المستهدف، والتقنية، والإجراء الأولي، والنتيجة، وضوابط الكشف والاحتواء والاسترداد. تشمل الحالات حقن المطالبات، تسميم البيانات، سرقة النموذج، استخراج التدريب، والهجمات على الاسترجاع والأدوات."
        : "Use MITRE ATLAS to map adversarial AI scenarios to targeted assets, techniques, initial access or manipulation, impact, and detection/containment controls. Prioritize prompt injection, data poisoning, model theft or extraction, training-data exposure, and attacks across retrieval and tool integrations.",
      ids: ["mitreAtlas", "owaspLlms", "eccIncident", "eccLogging"]
    };
  }

  if ((lower.includes("ecc") || lower.includes("nca")) && (lower.includes("risk") || lower.includes("process") || lower.includes("مخاطر"))) {
    return {
      text: isArabic
        ? "وفق ECC 2-2024، تبدأ إدارة مخاطر الأمن السيبراني بتحديد وتوثيق واعتماد منهجية المخاطر، ثم تطبيقها، وتقييم المخاطر مبكراً للمشاريع، وقبل تغييرات البنية أو خدمات الجهات الخارجية أو إطلاق المنتجات والخدمات. يجب مراجعة المنهج وتحديثه دورياً عند تغير المتطلبات التشريعية أو المعايير، وتوثيق الاعتماد."
        : "Under ECC 2-2024, cybersecurity risk management begins by identifying, documenting, and approving a methodology. The organization then applies it and performs risk assessments early in projects, before major infrastructure changes, when planning third-party services, and before releasing new technology services or products. The methodology must be reviewed and updated at planned intervals and when laws or standards change.",
      ids: ["eccRisk", "eccVulnerability", "eccIncident", "isoIncident"]
    };
  }

  if (lower.includes("ethics") || lower.includes("ethical") || lower.includes("أخلاقي") || lower.includes("اخلاقي")) {
    return {
      text: isArabic
        ? "عند تصميم نظام ذكاء اصطناعي، طبق مبادئ موثوقة وعادلة ومفيدة اجتماعياً: حدد الغرض والنطاق، وتجنب التمييز، واحم الخصوصية والأمن، ووازن بين الاستقلالية والمراقبة البشرية، ويفر رقماً واضحاً للمساءلة. قم بتوثيق الموديل والبيانات والمخرجات والتجاوزات."
        : "For responsible AI, define the purpose and scope, test for bias and harm, protect privacy and security, keep meaningful human oversight, and document accountability, model behavior, data sources, and exceptions. Prefer a human review for high-impact decisions.",
      ids: ["sdaiaMain", "sdaiaNationalStrategy", "eccRisk", "eccData", "isoIncident"]
    };
  }
  if (lower.includes("privacy") || lower.includes("pdpl") || lower.includes("personal data") || lower.includes("خصوصية") || lower.includes("البيانات الشخصية") || lower.includes("حماية البيانات")) {
    return {
      text: isArabic
        ? "تعامل مع البيانات الشخصية وفق تصنيفها وسياسات حفظها واستخدامها: قلل جمعها، وحدد الغرض والأساس القانوني، واقصر الوصول، واحمها بالتشفير والمراقبة، واعتمد إدارة دورة حياة وموافقة أو أساس مناسب حسب النظام السعودي. راجع ضوابط NCA للبيانات ومواد مكتب إدارة البيانات الوطنية المتاحة رسمياً."
        : "Apply privacy controls across the data lifecycle: minimize collection, define purpose and legal basis, restrict access, encrypt and monitor data, and document consent or another valid Saudi legal basis where applicable. SDAIA's PDPL resources and NCA's Data Cybersecurity Controls are the relevant starting sources.",
      ids: ["sdaiaPdpl", "ncaDcc", "eccData", "isoAccess", "isoLogging"]
    };
  }
  if (lower.includes("incident") || lower.includes("response") || lower.includes("حادث") || lower.includes("استجابة")) {
    return {
      text: isArabic
        ? "نفذ الاستجابة حسب شدة الحادث: حدد الحادث واحتوائه، واحفظ الأدلة والسجلات، واعزل الأصول المتضررة، واقيد الاتصالات غير الضرورية، ثم عالج واستفد من الدروس والتقرير بعد انتهاء الحادث. راقب السجلات باستمرار واحتفظ بها وفق مدة لا تقل عن 12 شهراً في ضوابط ECC عند وجود التطبيق."
        : "For an incident, identify and contain it, preserve evidence and logs, isolate affected assets, limit unnecessary connectivity, remediate, and conduct escalation, reporting, recovery, and lessons learned. ECC 2-2024 requires continuous monitoring and at least 12 months of log retention.",
      ids: ["eccIncident", "eccLogging", "isoIncident", "isoLogging"]
    };
  }
  if (lower.includes("vulner") || lower.includes("patch") || lower.includes("ثغرة") || lower.includes("تحديث")) {
    return {
      text: isArabic
        ? "اعتمد إدارة ثغرات منهجية: حصر الأصول، وفحصها دورياً، وتصنيف الثغرات حسب الخطورة والتعرض، وتحديد نافذة المعالجة والمالك، واختبار التصحيحات قبل النشر، والتحقق من الإغلاق. أعط الأولوية للثغرات القابلة للاستغلال والتعرض الخارجي."
        : "Run vulnerability management end-to-end: inventory assets, scan routinely, rank findings by severity and exposure, assign owners and remediation deadlines, test patches in a controlled path, and verify closure. Prioritize exploitable and internet-facing weaknesses.",
      ids: ["eccVulnerability", "eccRisk", "isoIncident"]
    };
  }
  if (lower.includes("backup") || lower.includes("recovery") || lower.includes("disaster") || lower.includes("نسخ احتياطي") || lower.includes("استعادة")) {
    return {
      text: isArabic
        ? "حدد أهداف استعادة الاتاحة والنقاط الحرجة، وأنشئ نسخاً احتياطية منفصلة ومحصنة، وسجل الملكية والتشفير وفترات الاحتفاظ، واختبر الاستعادة دورياً. ضمن سلامة النسخ وعدم إمكانية تعديلها مع اختبارات الانتقال من التعطل."
        : "Define recovery time and point objectives, maintain isolated and protected backups, encrypt and retain them according to policy, assign ownership, and test restoration regularly. Validate that backup credentials and data are not reachable through compromised primary systems.",
      ids: ["eccBackup", "eccData", "isoIncident"]
    };
  }
  if (lower.includes("web application") || lower.includes("app security") || lower.includes("secure code") || lower.includes("تطبيق ويب") || lower.includes("برمجي")) {
    return {
      text: isArabic
        ? "طبق الأمن أثناء تطوير وتشغيل التطبيق: تحقق المدخلات بشكل مركزي، واستخدم اعتمادا معتمداً، وطبق أقل صلاحية، وخزّن الأسرار خارج المصدر، واستخدم TLS والتشفير، ومرر اختبارات SAST وDAST واختبار الاختراق قبل الإطلاق. راقب الأخطاء والسجلات دون كشف الأسرار."
        : "Use secure development and operations: central input validation, secure authentication and sessions, least privilege, secret management outside source code, TLS and encryption, SAST/DAST and pre-release penetration testing. Monitor failures without exposing secrets.",
      ids: ["eccWebApp", "eccAccess", "eccLogging", "isoAccess"]
    };
  }
  if (lower.includes("sdaia") || lower.includes("سدايا") || lower.includes("ndmo") || lower.includes("national ai")) {
    return {
      text: isArabic
        ? "سدايا هي الهيئة الوطنية للبيانات والذكاء الاصطناعي، وتشرف على مبادرات البيانات والذكاء الاصطناعي والحوكمة ذات الصلة في المملكة. عند تطبيق الذكاء الاصطناعي، راجع مبادئ سدايا الأخلاقية للاستعمال المسؤول، والتزم بضوابط NCA للبيانات والأمن، واطلع على متطلبات النظام الوطني لحماية البيانات الشخصية."
        : "SDAIA is Saudi Arabia's national authority for data and AI. For AI projects, use SDAIA responsible-AI guidance, NCA cybersecurity and data controls, and applicable Saudi Personal Data Protection Law requirements.",
      ids: ["sdaiaMain", "sdaiaNationalStrategy", "sdaiaPdpl", "ncaDcc", "eccRisk"]
    };
  }

  if (lower.includes("prompt") || lower.includes("injection") || lower.includes("حقن") || lower.includes("أوامر")) {
    return {
      text: isArabic
        ? `لأصل ${asset}، عالج المدخلات، وافصل التعليمات عن البيانات، واقصر صلاحيات الأدوات، وسجل محاولات التجاوز.`
        : `For ${asset}, validate inputs, separate instructions from data, restrict tools, and log override attempts.`,
      ids: ["eccAccess", "eccLogging", "isoAccess", "isoLogging"]
    };
  }
  if (lower.includes("data") || lower.includes("leak") || lower.includes("بيان") || lower.includes("تسرب")) {
    return {
      text: isArabic
        ? "قلل الاسترجاع للصلاحيات الأدنى، وقلل السياق الحساس، وقم بتنقيح المخرجات، وفعّل مراقبة فقد البيانات."
        : "Use least-privilege retrieval, minimize sensitive context, redact outputs, and enable data-loss monitoring.",
      ids: ["eccData", "eccLogging", "isoAccess", "isoLogging"]
    };
  }
  if (lower.includes("risk") || lower.includes("assess") || lower.includes("مخاطر") || lower.includes("تقييم")) {
    return {
      text: isArabic
        ? `تقييم ${threatName} الحالي درجته ${scoreValue.textContent} (${scoreLevel.textContent}). راجع الضوابط المقترحة وسجّل مالك المعالجة.`
        : `The current ${threatName} assessment is score ${scoreValue.textContent} (${scoreLevel.textContent}). Review the recommended controls and record mitigation ownership.`,
      ids: ["eccRisk", "eccIncident", "isoIncident"]
    };
  }
  return {
    text: isArabic
      ? `بالنسبة إلى ${threatName}، أعط الأولوية للتحقق من المدخلات، ومبدأ أقل صلاحية، وتسجيل التدقيق، وخطة تراجع مراقبة.`
      : `For ${threatName}, prioritize input validation, least privilege, audit logging, and a monitored rollback plan.`,
    ids: ["eccRisk", "eccAccess", "eccLogging", "isoAccess", "isoLogging"]
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getThreatProfile(threat, isArabic) {
  const profiles = {
    "Prompt injection": {
      en: {
        scenario: "A user, retrieved document, or external tool result embeds instructions that conflict with system policy. The model follows the untrusted content, exposes restricted context, executes unauthorized tool calls, or returns manipulated output.",
        assets: "System prompt, model context, retrieved data, tools and actions, secrets, chat history, and model outputs.",
        evidence: "Repeated instruction override attempts, tool-call anomalies, hidden text or document instructions, output policy violations, and unexpected permissions.",
        residual: "Residual risk remains where prompts are adversarial, retrieval sources are untrusted, or tools can cause irreversible actions."
      },
      ar: {
        scenario: "قد يدرج مستخدم أو مستند مسترجع أو نتيجة أداة تعليمات تتعارض مع سياسات النظام. قد يتبع النموذج المحتوى غير الموثوق، أو يكشف سياقاً مقيداً، أو ينفذ أدوات دون إذن، أو ينتج مخرجات مضللة.",
        assets: "موجه النظام، سياق النموذج، البيانات المسترجعة، الأدوات والإجراءات، الأسرار، سجلات المحادثة، ومخرجات النموذج.",
        evidence: "محاولات متكررة لتجاوز التعليمات، سلوك غير متوقع للأدوات، نصوص مخفية في المستندات، انتهاكات مخرجات السياسة، وصلاحيات غير معتادة.",
        residual: "يبقى خطر متبقٍ عندما تكون المطالبات عدائية، أو المصادر المسترجعة غير موثوقة، أو قد تتسبب الأدوات في إجراءات غير قابلة للتراجع."
      }
    },
    "Data leakage": {
      en: { scenario: "Sensitive data is retrieved or disclosed through prompts, outputs, logs, or training context.", assets: "PII, credentials, private documents, embeddings, logs, and retrieved context.", evidence: "Output containing restricted data, excessive retrieval, unmasked logs, or cross-tenant exposure.", residual: "Residual risk depends on retrieval policy, tenant isolation, retention, and output filtering." },
      ar: { scenario: "قد تُكشف البيانات الحساسة عبر المطالبات أو المخرجات أو السجلات أو سياق التدريب.", assets: "البيانات الشخصية، الاعتمادات، المستندات الخاصة، التمثيلات المتجهة، السجلات، والسياق المسترجع.", evidence: "ظهور بيانات مقيدة في المخرجات، استرجاع زائد، سجلات غير مقنعة، أو تعرض بيانات بين المستأجرين.", residual: "يعتمد الخطر المتبقي على سياسة الاسترجاع، وعزل المستأجرين، والاحتفاظ، وتنقية المخرجات." }
    },
    "Model theft": {
      en: { scenario: "Repeated extraction queries attempt to reconstruct model behavior, weights, or proprietary system assets.", assets: "Model endpoint, weights, prompts, routing logic, and API usage telemetry.", evidence: "High-volume query patterns, systematic paraphrasing, behavior replication attempts, or anomalous usage.", residual: "Residual extraction risk remains for exposed models and insufficient endpoint monitoring." },
      ar: { scenario: "تسعى استعلامات متكررة لاستنتاج سلوك النموذج أو أوزانه أو الأصول النظامية المسجلة ملكية.", assets: "نقطة نهاية النموذج، الأوزان، المطالبات، منطق التوجيه، وقياسات الاستخدام.", evidence: "حجم استعلامات مرتفع، إعادة صياغة منهجية، محاولات نسخ السلوك، أو استخدام شاذ.", residual: "يبقى خطر الاستنساخ للنماذج المكشوفة وساحات المراقبة غير الكافية." }
    },
    "Unauthorized access": {
      en: { scenario: "A principal gains or escalates access to AI tools, data, workflows, or administrative functions.", assets: "Accounts, credentials, privileged roles, tool policies, and action logs.", evidence: "Invalid authentication, excessive permissions, MFA bypass, or unauthorized tool invocation.", residual: "Residual risk depends on least privilege, session controls, approval workflows, and periodic access review." },
      ar: { scenario: "يحصل طرف غير مصرح له على وصول أو صلاحيات متصاعدة لنماذج الذكاء الاصطناعي أو الأدوات أو سير العمل.", assets: "الحسابات، الاعتمادات، الأدوار المميزة، سياسات الأدوات، وسجلات الإجراءات.", evidence: "فشل مصادقة، صلاحيات زائدة، تجاوز التحقق متعدد العوامل، أو استدعاء أدوات غير مصرح به.", residual: "يعتمد الخطر المتبقي على أقل صلاحية، وضبط الجلسات، واعتماد الإجراءات، ومراجعة الوصول دورياً." }
    },
    "Data poisoning": {
      en: { scenario: "Untrusted or altered data changes training, retrieval, or evaluation outcomes.", assets: "Training datasets, retrieval indexes, labels, checkpoints, and update pipelines.", evidence: "Unexpected drift, source anomalies, altered labels, degraded outputs, or index manipulation.", residual: "Residual poisoning risk remains if source lineage and model rollback controls are incomplete." },
      ar: { scenario: "تغير البيانات غير الموثوقة أو المعدلة نتائج التدريب أو الاسترجاع أو التقييم.", assets: "بيانات التدريب، فهارس الاسترجاع، التصنيفات، النسخ النموذجية، ومسارات التحديث.", evidence: "انحراف غير متوقع، شذوذ المصدر، تصنيفات معدلة، تدهور المخرجات، أو تعديل الفهرس.", residual: "يبقى خطر التسميم إذا كانت أصول البيانات ونقاط التراجع غير مكتملة." }
    },
    "AI bias and discrimination": {
      en: { scenario: "Model outcomes create measurable disparate impact or unfair treatment across affected groups.", assets: "Training data, fairness metrics, decisions, affected persons, and appeal records.", evidence: "Disparate error rates, proxy features, unequal outcomes, or complaints.", residual: "Residual bias can remain under unseen populations, drift, or changing decision contexts." },
      ar: { scenario: "تنتج مخرجات النموذج أثراً متبايناً قابلاً للقياس أو معاملة غير عادلة لفئات متأثرة.", assets: "بيانات التدريب، مقاييس العدالة، القرارات، الأفراد المتأثرون، وسجلات التظلم.", evidence: "معدلات خطأ متباينة، ميزات وكيلية، نتائج غير متساوية، أو شكاوى.", residual: "قد يبقى تحيز متبقٍ في فئات غير مرئية أو عند الانحراف أو تغير سياق القرار." }
    },
    "Insufficient human oversight": {
      en: { scenario: "A high-impact or uncertain AI decision proceeds without competent, independent, actionable human review.", assets: "Approval authority, review queue, override controls, audit trail, and escalation process.", evidence: "No reviewer, disabled escalation, ignored alerts, or undocumented overrides.", residual: "Residual risk persists where review is nominal rather than authorized and technically effective." },
      ar: { scenario: "يمضي قرار حساس أو غير مؤكد دون مراجعة بشرية مؤهلة ومستقلة قابلة للتنفيذ.", assets: "صلاحيات الاعتماد، قائمة المراجعة، ضوابط التجاوز، سجل التدقيق، وعمليات التصعيد.", evidence: "عدم وجود مراجع، تعطيل التصعيد، تجاهل التنبيهات، أو تجاوزات غير موثقة.", residual: "يبقى الخطر عندما تكون المراجعة شكلية بدلاً من صلاحية ومؤهلية فعالة." }
    },
    "EU AI Act non-compliance": {
      en: { scenario: "The AI system lacks correct classification, technical documentation, risk management, conformity evidence, or post-market monitoring.", assets: "Legal classification, technical file, quality system, data, testing, and monitoring evidence.", evidence: "Missing inventory, unknown risk category, incomplete records, or absent conformity workflow.", residual: "Compliance risk remains until applicability and controls are validated by authorized legal and technical reviewers." },
      ar: { scenario: "يفتقد النظام لتصنيف صحيح أو وثائق تقنية أو إدارة مخاطر أو أدلة مطابقة أو مراقبة بعد التسويق.", assets: "التصنيف القانوني، الملف الفني، نظام الجودة، البيانات، الاختبارات، وأدلة المراقبة.", evidence: "جرد مفقود، فئة مخاطر غير معروفة، سجلات ناقصة، أو غياب سير المطابقة.", residual: "يبقى خطر الامتثال حتى يتحقق مراجعون قانونيون وتقنيون مخولون من الانطباق والضوابط." }
    },
    "AI management system gap": {
      en: { scenario: "AI governance is not established across policy, lifecycle, roles, risk, suppliers, controls, audit, and improvement.", assets: "AIMS policy, roles, inventory, risk register, suppliers, objectives, audit evidence, and improvement actions.", evidence: "No accountable owner, fragmented controls, missing lifecycle gates, or weak audit evidence.", residual: "Residual governance risk remains until the management system is implemented and independently audited." },
      ar: { scenario: "لا توجد حوكمة ذكية مترابطة تشمل السياسة والدورة الحياتية والأدوار والمخاطر والموردين والضوابط والتدقيق والتحسين.", assets: "سياسة نظام إدارة الذكاء الاصطناعي، الأدوار، الجرد، سجل المخاطر، الموردين، الأهداف، أدلة التدقيق، وإجراءات التحسين.", evidence: "غياب مالك مسؤول، ضوابط متفرقة، نقاط حياة مفقودة، أو أدلة تدقيق ضعيفة.", residual: "يبقى خطر الحوكمة حتى تطبيق نظام الإدارة وإجراء تدقيق مستقل له." }
    }
  };
  return profiles[threat]?.[isArabic ? "ar" : "en"] || {
    en: { scenario: "The AI system presents a cybersecurity risk requiring structured validation.", assets: "Model, data, tools, infrastructure, users, and outputs.", evidence: "Observed risk indicators, incidents, tests, or control gaps.", residual: "Residual risk requires independent validation." },
    ar: { scenario: "يعرض نظام الذكاء الاصطناعي خطراً سيبرانيا يتطلب تحققاً منظماً.", assets: "النموذج والبيانات والأدوات والبنية التحتية والمستخدمون والمخرجات.", evidence: "مؤشرات خطر أو حوادث أو اختبارات أو فجوات ضوابط.", residual: "يتطلب الخطر المتبقي تحققاً مستقلاً." }
  }[isArabic ? "ar" : "en"];
}

function exportCyberRiskReport() {
  const asset = document.querySelector("#asset").value.trim() || "Unassigned asset";
  const assetId = document.querySelector("#assetId").value.trim();
  const threat = document.querySelector("#threat").value;
  const impact = document.querySelector("#impact").options[document.querySelector("#impact").selectedIndex].text;
  const likelihood = document.querySelector("#likelihood").options[document.querySelector("#likelihood").selectedIndex].text;
  const status = document.querySelector("#statusResult").textContent;
  const context = document.querySelector("#context").value.trim();
  const controls = [...document.querySelectorAll("#controlsList li")].map(item => ({
    control: item.querySelector("span")?.textContent || item.textContent,
    reference: item.querySelector(".control-reference")?.textContent || ""
  }));
  const systemOwner = document.querySelector("#systemOwner")?.value.trim();
  const assessor = document.querySelector("#assessor")?.value.trim();
  const dueDate = document.querySelector("#dueDate")?.value;
  const dataClassification = document.querySelector("#dataClassification")?.value;
  const deploymentEnvironment = document.querySelector("#deploymentEnvironment")?.value;
  const approvalStatus = document.querySelector("#approvalStatus")?.value;
  const score = scoreValue.textContent;
  const level = scoreLevel.text;
  const generated = new Date().toISOString();
  const isArabic = language === "ar";
  const title = isArabic ? "تقرير تقييم مخاطر الذكاء الاصطناعي السيبراني" : "AI Cyber Risk Assessment Report";
  const profile = getThreatProfile(threat, isArabic);
  const documentId = `CRA-${assetId || "AI"}-${generated.slice(0, 10).replaceAll("-", "")}-${String(score).padStart(2, "0")}`;
  const testPlan = collectTestPlan();

  const sourceLinks = [
    ["NIST AI RMF 1.0", "https://www.nist.gov/itl/ai-risk-management-framework"],
    ["OWASP Top 10 for LLM Applications", "https://owasp.org/www-project-top-10-for-large-language-model-applications/"],
    ["MITRE ATLAS", "https://atlas.mitre.org/"],
    ["EU AI Act — Regulation (EU) 2024/1689", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"],
    ["ISO/IEC 42001:2023", "https://www.iso.org/standard/81230.html"],
    ["NCA ECC 2-2024", "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/"],
    ["NCA DCC-1:2022", "https://nca.gov.sa/en/regulatory-documents/controls-list/dcc/"],
    ["ISO/IEC 27001:2022", "https://www.iso.org/standard/27001"]
  ];

  const reportHtml = `<!doctype html>
<html lang="${isArabic ? "ar" : "en"}" dir="${isArabic ? "rtl" : "ltr"}">
<head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>
body{font-family:Arial,sans-serif;max-width:900px;margin:auto;padding:32px;color:#18211f}
h1{margin-bottom:4px}h2{border-bottom:1px solid #dfe5e2;padding-bottom:8px;margin-top:28px}
.meta{color:#68726f}.score{font-size:28px;font-weight:700}.level{color:#b44d45;font-weight:700}
table{width:100%;border-collapse:collapse}td,th{border:1px solid #dfe5e2;padding:10px;text-align:start}
.controls{line-height:1.8}.sources a{display:inline-block;margin:4px 8px 4px 0}
.callout{background:#edf5f1;border:1px solid #c9ddd4;border-radius:8px;padding:14px}
.control-table th{background:#f3f5f2}
.notice{background:#f3f5f2;border-left:4px solid #c78729;padding:12px}
@media print{button{display:none}.notice{break-inside:avoid}}
</style></head>
<body>
<h1>${escapeHtml(title)}</h1>
<p class="meta">${escapeHtml(generated)}</p>
<p class="meta">${isArabic ? "معرّف التقرير" : "Report ID"}: <strong>${escapeHtml(documentId)}</strong></p>
<h2>${isArabic ? "التنبيه التنفيذي" : "Executive finding"}</h2>
<p class="callout">${escapeHtml(isArabic
    ? `التقييم للأصل ${asset} هو ${level} بدرجة ${score}. تتطلب النتيجة خطة معالجة ذات مالك ومهلة وأدلة إغلاق قابلة للتدقيق.`
    : `The documented risk rating for ${asset} is ${level}, with score ${score}. The finding requires an owned remediation plan with a due date and auditable closure evidence.`)}</p>
<h2>${isArabic ? "ملخص المخاطر" : "Risk summary"}</h2>
<p class="score">${escapeHtml(score)} — <span class="level">${escapeHtml(level)}</span></p>
<table><tbody>
<tr><th>${isArabic ? "الأصل" : "Asset"}</th><td>${escapeHtml(asset)} (${escapeHtml(assetId)})</td></tr>
<tr><th>${isArabic ? "التهديد" : "Threat"}</th><td>${escapeHtml(threat)}</td></tr>
<tr><th>${isArabic ? "الأثر" : "Impact"}</th><td>${escapeHtml(impact)}</td></tr>
<tr><th>${isArabic ? "الاحتمالية" : "Likelihood"}</th><td>${escapeHtml(likelihood)}</td></tr>
<tr><th>${isArabic ? "الحالة" : "Status"}</th><td>${escapeHtml(status)}</td></tr>
<tr><th>${isArabic ? "مالك النظام" : "System owner"}</th><td>${escapeHtml(systemOwner || "Not assigned")}</td></tr>
<tr><th>${isArabic ? "المقيّم" : "Assessed by"}</th><td>${escapeHtml(assessor || "Not recorded")}</td></tr>
<tr><th>${isArabic ? "بيئة التشغيل" : "Deployment environment"}</th><td>${escapeHtml(deploymentEnvironment || "Not specified")}</td></tr>
<tr><th>${isArabic ? "تصنيف البيانات" : "Data classification"}</th><td>${escapeHtml(dataClassification || "Not specified")}</td></tr>
<tr><th>${isArabic ? "موعد المعالجة" : "Mitigation due date"}</th><td>${escapeHtml(dueDate || "Not assigned")}</td></tr>
<tr><th>${isArabic ? "حالة الاعتماد" : "Approval status"}</th><td>${escapeHtml(approvalStatus || "Draft")}</td></tr>
</tbody></table>
<h2>${isArabic ? "الأدلة والسياق" : "Evidence and context"}</h2>
<p class="callout">${escapeHtml(context || (isArabic ? "لم يتم تقديم سياق للحادث." : "No incident context was provided."))}</p>
<h2>${isArabic ? "سيناريو الخطر" : "Threat scenario"}</h2>
<p>${escapeHtml(profile.scenario)}</p>
<h2>${isArabic ? "الأصول المتأثرة" : "Affected assets"}</h2>
<p>${escapeHtml(profile.assets)}</p>
<h2>${isArabic ? "دليل التحقق المطلوب" : "Evidence needed for validation"}</h2>
<p>${escapeHtml(profile.evidence)}</p>
<h2>${isArabic ? "متطلبات الضوابط والمراجع" : "Control requirements and traceability"}</h2>
<table class="control-table"><thead><tr>
<th>${isArabic ? "الأولوية" : "Priority"}</th>
<th>${isArabic ? "الضابط" : "Control"}</th>
<th>${isArabic ? "المالك المقترح" : "Suggested owner"}</th>
<th>${isArabic ? "دليل الإغلاق" : "Closure evidence"}</th>
</tr></thead><tbody>${controls.map((control, index) => `
<tr><td>${index === 0 ? (isArabic ? "عالية" : "High") : (isArabic ? "متوسطة" : "Medium")}</td>
<td>${escapeHtml(control.control)}<br><small>${escapeHtml(control.reference)}</small></td>
<td>${isArabic ? "فريق أمن الذكاء الاصطناعي أو الأمن السيبراني" : "AI Security or Cybersecurity team"}</td>
<td>${isArabic ? "سياسة معتمدة، اختبار، سجل تنفيذ، ومراجع مستقل" : "Approved policy, test result, implementation log, and independent review"}</td></tr>`).join("")}</tbody></table>
<h2>${isArabic ? "الخطر المتبقي" : "Residual risk"}</h2>
<p class="notice">${escapeHtml(profile.residual)}</p>
<h2>${isArabic ? "نتائج خطة الاختبار" : "Control test execution"}</h2>
${testPlan.length ? `<table class="control-table"><thead><tr>
<th>${isArabic ? "الضابط" : "Control"}</th>
<th>${isArabic ? "المراجعة" : "Reference"}</th>
<th>${isArabic ? "الحالة" : "Status"}</th>
<th>${isArabic ? "النتيجة" : "Result"}</th>
</tr></thead><tbody>${testPlan.map(test => `
<tr><td>${escapeHtml(test.control)}</td><td>${escapeHtml(test.reference)}</td>
<td>${test.completed ? (isArabic ? "تم الفحص" : "Checked") : (isArabic ? "غير مكتمل" : "Incomplete")}</td>
<td>${escapeHtml(test.result || (isArabic ? "غير مسجل" : "Not recorded"))}</td></tr>`).join("")}</tbody></table>`
  : `<p>${isArabic ? "لم يتم إنشاء خطة اختبار." : "No control test plan was generated."}</p>`}
<h2>${isArabic ? "المصادر الأساسية" : "Authoritative sources"}</h2>
<p class="sources">${sourceLinks.map(([name, url]) => `<a href="${url}" target="_blank">${escapeHtml(name)}</a>`).join("")}</p>
<h2>${isArabic ? "الحدود والتوصية" : "Limitations and recommendation"}</h2>
<p class="notice">${isArabic
    ? "تعتمد هذه الوثيقة على المعلومات المدخلة وإطار ضوابط مرجعي. يتعين على مالك النظام ومهندس الأمن وممثل الامتثال التحقق من النطاق والبيانات والتقنيات والملاحقة القانونية، وتوثيق الاختبارات والموافقات قبل قبول الخطر أو تشغيل المعالجة."
    : "This record is based on supplied evidence and a reference control framework. The system owner, security engineer, and compliance reviewer must validate scope, data flows, technology architecture, applicable law, test evidence, and approvals before risk acceptance or production remediation."}</p>
<h2>${isArabic ? "منهجية التقييم" : "Assessment methodology"}</h2>
<p>${isArabic
    ? "درجة المخاطر = الأثر × الاحتمالية، في نطاق 1–16. تنقسم المعالجة إلى منع، كشف، احتواء، استعادة، ومراقبة مستمرة؛ ويكتمل الإغلاق باختبار السيطرة ومراجعة مستقلة وتسجيل الخطر المتبقي."
    : "Risk score = impact × likelihood, on a 1–16 scale. Remediation is documented across prevent, detect, contain, recover, and continuously monitor; closure requires control testing, independent review, and residual-risk recording."}</p>
</body></html>`;

  const blob = new Blob([reportHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `cyber-risk-report-${assetId || "AI-system"}-${generated.slice(0, 10)}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

exportReportButton?.addEventListener("click", exportCyberRiskReport);

chatForm?.addEventListener("submit", event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  addChatMessage(question, "user");
  chatInput.value = "";
  chatSend.disabled = true;
  chatForm.setAttribute("aria-busy", "true");
  const loadingText = language === "ar" ? "جاري إعداد الإجابة..." : "Preparing a response...";
  const loadingMessage = addChatMessage(loadingText, "bot");
  setTimeout(() => {
    loadingMessage.remove();
    const guardResult = runChatGuards(question);
    if (guardResult.blocked) {
      addChatMessage(guardResult.text, "bot");
      addCitations(guardResult.ids);
    } else {
      const result = answerRiskQuestion(question);
      addChatMessage(result.text, "bot");
      addCitations(result.ids);
    }
    chatSend.disabled = false;
    chatForm.setAttribute("aria-busy", "false");
    chatInput.focus();
  }, 180);
});

function applyLanguage() {
  const arabic = language === "ar";
  const copy = translations[language];

  document.documentElement.lang = arabic ? "ar" : "en";
  document.documentElement.dir = arabic ? "rtl" : "ltr";
  document.title = arabic ? "تقييم مخاطر الأمن السيبراني" : "Cyber Risk Assessment";
  document.querySelector("#mainNav").setAttribute("aria-label", copy.mainNav);
  languageButton.textContent = arabic ? "English" : "عربي";
  languageButton.setAttribute("aria-label", arabic ? "Switch to English" : "Switch to Arabic");
  document.querySelector(".icon-button").setAttribute("aria-label", copy.notifications);
  chatInput.setAttribute("aria-label", copy.sendMessage);
  chatSend.setAttribute("aria-label", copy.sendMessage);
  chatInput.placeholder = copy.chatPlaceholder;
  const suggestedLabels = arabic
    ? [
        ["ما هي عملية تقييم مخاطر ECC؟", "عملية مخاطر ECC"],
        ["كيف نحكم أخلاقيات الذكاء الاصطناعي؟", "أخلاقيات الذكاء الاصطناعي"],
        ["كيف أستجيب لحادث سيبراني؟", "الاستجابة للحوادث"]
      ]
    : [
        ["What is the NCA ECC 2-2024 risk process?", "ECC risk process"],
        ["How should AI ethics be governed?", "AI ethics"],
        ["How do I respond to a cyber incident?", "Incident response"]
      ];
  suggestedQuestions.querySelectorAll("button").forEach((button, index) => {
    button.textContent = suggestedLabels[index][1];
    button.dataset.question = suggestedLabels[index][0];
  });

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (copy[key]) element.textContent = copy[key];
  });

  const threatLabels = arabic
    ? {
        "Prompt injection": "حقن الأوامر",
        "Data leakage": "تسرب البيانات",
        "Model theft": "سرقة النموذج",
        "Unauthorized access": "الوصول غير المصرح",
        "Data poisoning": "تسميم البيانات",
        "AI bias and discrimination": "تحيز الذكاء الاصطناعي والتمييز",
        "Insufficient human oversight": "عدم كفاية الإشراف البشري",
        "EU AI Act non-compliance": "عدم الامتثال لقانون الذكاء الاصطناعي الأوروبي",
        "AI management system gap": "فجوة في نظام إدارة الذكاء الاصطناعي"
      }
    : {
        "Prompt injection": "Prompt injection",
        "Data leakage": "Data leakage",
        "Model theft": "Model theft",
        "Unauthorized access": "Unauthorized access",
        "Data poisoning": "Data poisoning",
        "AI bias and discrimination": "AI bias and discrimination",
        "Insufficient human oversight": "Insufficient human oversight",
        "EU AI Act non-compliance": "EU AI Act non-compliance",
        "AI management system gap": "AI management system gap"
      };
  document.querySelectorAll("#threat option").forEach(option => {
    option.textContent = threatLabels[option.value];
  });

  const impactLabels = arabic
    ? ["منخفض", "متوسط", "مرتفع", "حرج"]
    : ["Low", "Moderate", "High", "Critical"];
  document.querySelectorAll("#impact option").forEach((option, index) => {
    option.textContent = impactLabels[index];
  });

  const likelihoodLabels = arabic
    ? ["نادر", "محتمل", "مرجح", "مرجح جدًا"]
    : ["Rare", "Possible", "Likely", "Almost certain"];
  document.querySelectorAll("#likelihood option").forEach((option, index) => {
    option.textContent = likelihoodLabels[index];
  });

  document.querySelectorAll("#mitigationRequired option").forEach((option, index) => {
    option.textContent = arabic ? (index === 0 ? "نعم" : "لا") : (index === 0 ? "Yes" : "No");
  });

  const asset = document.querySelector("#asset");
  if (asset.value === "Customer Chatbot" || asset.value === "روبوت محادثة العملاء") {
    asset.value = arabic ? "روبوت محادثة العملاء" : "Customer Chatbot";
  }

  const context = document.querySelector("#context");
  if (
    context.value === "User input can override the system prompt and expose restricted tools."
    || context.value === "يمكن لمدخلات المستخدم تجاوز موجه النظام والكشف عن الأدوات المقيدة."
  ) {
    context.value = arabic
      ? "يمكن لمدخلات المستخدم تجاوز موجه النظام والكشف عن الأدوات المقيدة."
      : "User input can override the system prompt and expose restricted tools.";
  }

  chatMessages.innerHTML = "";
  addChatMessage(copy.chatWelcome, "bot");
  renderAssessment();
}

languageButton.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  applyLanguage();
});

suggestedQuestions.addEventListener("click", event => {
  const button = event.target.closest("button[data-question]");
  if (!button) return;
  chatInput.value = button.dataset.question;
  chatForm.requestSubmit();
});
