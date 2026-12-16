import type { ParsedResume } from "./resumeParser";

export const TARGET_ROLES = [
  { value: "BACKEND", label: "Backend Developer" },
  { value: "FRONTEND", label: "Frontend Developer" },
  { value: "FULLSTACK", label: "Full-Stack Developer" },
  { value: "MOBILE", label: "Mobile Developer" },
  { value: "AI_ML", label: "AI / ML Engineer" },
  { value: "DEVOPS", label: "DevOps / Cloud Engineer" },
  { value: "EMBEDDED", label: "Embedded / IoT Engineer" },
  { value: "QA", label: "QA / Automation Engineer" },
  { value: "DESIGN", label: "UI/UX & Product Designer" },
] as const;

export const EXPERIENCE_LEVELS = [
  { value: "FRESHER", label: "Final Year / Fresher" },
  { value: "ONE_TO_TWO_YEARS", label: "1–2 Years" },
  { value: "THREE_TO_FIVE_YEARS", label: "3–5 Years" },
  { value: "FIVE_PLUS_YEARS", label: "5+ Years" },
] as const;

export type TargetRole = (typeof TARGET_ROLES)[number]["value"];
export type ExperienceTier = (typeof EXPERIENCE_LEVELS)[number]["value"];

interface RoleSkillSpec {
  core: { label: string; patterns: RegExp[] }[];
  bonus: { label: string; patterns: RegExp[] }[];
}

const s = (label: string, ...patterns: RegExp[]) => ({ label, patterns });

const ROLE_SKILLS: Record<TargetRole, RoleSkillSpec> = {
  BACKEND: {
    core: [
      s("Node.js / Express", /\bnode(?:\.?js)?\b/i, /\bexpress(?:\.?js)?\b/i, /\bnest\.?js\b/i),
      s("Python / Django / FastAPI", /\bpython\b/i, /\bdjango\b/i, /\bfastapi\b/i, /\bflask\b/i),
      s("Java / Spring / Go", /\bjava\b(?!script)/i, /\bspring\s*boot\b/i, /\bgolang\b/i, /\bgo\b/),
      s("SQL / PostgreSQL / MySQL", /\bpostgres(?:ql)?\b/i, /\bmysql\b/i, /\bsql\b/i, /\bprisma\b/i),
      s("REST / GraphQL APIs", /\brest(?:ful)?\s*apis?\b/i, /\bgraphql\b/i, /\bapi\b/i),
      s("Auth / Security (JWT/OAuth)", /\bjwt\b/i, /\boauth\b/i, /\bauth(?:entication|orization)?\b/i),
      s("Docker / Containers", /\bdocker\b/i, /\bcontainers?\b/i),
      s("Git / GitHub", /\bgit\b/i, /\bgithub\b/i),
    ],
    bonus: [
      s("Redis / Caching", /\bredis\b/i, /\bcaching\b/i),
      s("MongoDB", /\bmongodb\b/i, /\bmongoose\b/i),
      s("AWS / Cloud", /\baws\b/i, /\bgcp\b/i, /\bazure\b/i, /\bec2\b/i, /\bs3\b/i),
      s("Microservices / Queues", /\bmicroservices?\b/i, /\bkafka\b/i, /\brabbitmq\b/i, /\bbullmq\b/i),
      s("TypeScript", /\btypescript\b/i, /\bts\b/),
      s("Testing (Jest/Pytest)", /\bjest\b/i, /\bpytest\b/i, /\bunit\s*test/i),
    ],
  },
  FRONTEND: {
    core: [
      s("React / Next.js", /\breact(?:\.?js)?\b/i, /\bnext(?:\.?js)?\b/i),
      s("TypeScript", /\btypescript\b/i),
      s("JavaScript (ES6+)", /\bjavascript\b/i, /\bes6\b/i),
      s("HTML5 / CSS3", /\bhtml5?\b/i, /\bcss3?\b/i),
      s("Tailwind CSS / UI Libs", /\btailwind(?:\s*css)?\b/i, /\bshadcn\b/i, /\bmui\b/i, /\bsass\b/i),
      s("State Management", /\bredux\b/i, /\bzustand\b/i, /\breact\s*query\b/i, /\bcontext\s*api\b/i),
      s("REST / API Integration", /\brest\b/i, /\bfetch\b/i, /\baxios\b/i, /\bgraphql\b/i),
      s("Responsive / Accessibility", /\bresponsive\b/i, /\baccessibility\b/i, /\ba11y\b/i, /\bwcag\b/i),
    ],
    bonus: [
      s("Vite / Webpack", /\bvite\b/i, /\bwebpack\b/i),
      s("Testing (Jest/Cypress/Playwright)", /\bjest\b/i, /\bcypress\b/i, /\bplaywright\b/i, /\bvitest\b/i),
      s("Performance / Core Web Vitals", /\blighthouse\b/i, /\bcore\s*web\s*vitals\b/i, /\bssr\b/i, /\bseo\b/i),
      s("Figma", /\bfigma\b/i),
      s("Git / CI", /\bgit\b/i, /\bgithub\s*actions\b/i),
    ],
  },
  FULLSTACK: {
    core: [
      s("React / Next.js", /\breact(?:\.?js)?\b/i, /\bnext(?:\.?js)?\b/i),
      s("TypeScript / JavaScript", /\btypescript\b/i, /\bjavascript\b/i),
      s("Node.js / Express / Backend", /\bnode(?:\.?js)?\b/i, /\bexpress\b/i, /\bdjango\b/i, /\bfastapi\b/i),
      s("PostgreSQL / MongoDB", /\bpostgres(?:ql)?\b/i, /\bmongodb\b/i, /\bmysql\b/i, /\bsql\b/i),
      s("Prisma / ORM", /\bprisma\b/i, /\bdrizzle\b/i, /\bmongoose\b/i, /\bsequelize\b/i),
      s("REST / GraphQL APIs", /\brest\b/i, /\bgraphql\b/i, /\bapi\b/i),
      s("Auth (NextAuth/JWT)", /\bjwt\b/i, /\bnextauth\b/i, /\boauth\b/i, /\bauth\b/i),
      s("Git & Deployment", /\bgit\b/i, /\bvercel\b/i, /\bdocker\b/i, /\baws\b/i),
    ],
    bonus: [
      s("Tailwind CSS", /\btailwind\b/i),
      s("Docker", /\bdocker\b/i),
      s("Redis / Queues", /\bredis\b/i, /\bsocket\.?io\b/i, /\bwebsockets?\b/i),
      s("Payments / Webhooks", /\brazorpay\b/i, /\bstripe\b/i, /\bwebhooks?\b/i),
      s("CI/CD", /\bci\/?cd\b/i, /\bgithub\s*actions\b/i),
    ],
  },
  MOBILE: {
    core: [
      s("React Native / Flutter", /\breact\s*native\b/i, /\bflutter\b/i),
      s("Android (Kotlin/Java)", /\bkotlin\b/i, /\bandroid\b/i),
      s("iOS (Swift)", /\bswift\b/i, /\bios\b/i),
      s("TypeScript / Dart", /\bdart\b/i, /\btypescript\b/i, /\bjavascript\b/i),
      s("Firebase / REST APIs", /\bfirebase\b/i, /\brest\b/i, /\bgraphql\b/i, /\bapi\b/i),
      s("Local Storage / State", /\bsqlite\b/i, /\basyncstorage\b/i, /\bredux\b/i, /\briverpod\b/i, /\bbloc\b/i),
      s("App Store / Play Store", /\bplay\s*store\b/i, /\bapp\s*store\b/i, /\bexpo\b/i),
    ],
    bonus: [
      s("Push Notifications / FCM", /\bfcm\b/i, /\bpush\s*notifications?\b/i),
      s("Deep Linking", /\bdeep\s*link/i),
      s("Offline Sync", /\boffline\b/i),
      s("Testing / Detox", /\bdetox\b/i, /\bjest\b/i),
    ],
  },
  AI_ML: {
    core: [
      s("Python", /\bpython\b/i),
      s("PyTorch / TensorFlow", /\bpytorch\b/i, /\btensorflow\b/i, /\bkeras\b/i),
      s("Scikit-learn / Pandas / NumPy", /\bscikit-learn\b/i, /\bsklearn\b/i, /\bpandas\b/i, /\bnumpy\b/i),
      s("LLMs / RAG / LangChain", /\bllm\b/i, /\brag\b/i, /\blangchain\b/i, /\bopenai\b/i, /\bgemini\b/i),
      s("NLP / Computer Vision", /\bnlp\b/i, /\bhugging\s*face\b/i, /\btransformers\b/i, /\bopencv\b/i),
      s("Vector DB / Embeddings", /\bpgvector\b/i, /\bpinecone\b/i, /\bchroma\b/i, /\bfaiss\b/i, /\bembeddings?\b/i),
      s("FastAPI / Model Serving", /\bfastapi\b/i, /\bflask\b/i, /\bmlops\b/i, /\bdocker\b/i),
    ],
    bonus: [
      s("Fine-tuning / LoRA", /\bfine-?tun/i, /\blora\b/i),
      s("SQL", /\bsql\b/i, /\bpostgres\b/i),
      s("Evaluation / Benchmarks", /\beval/i, /\bf1\b/i, /\baccuracy\b/i, /\bprecision\b/i),
      s("AWS / GPU Cloud", /\baws\b/i, /\bsagemaker\b/i, /\bvertex\b/i),
    ],
  },
  DEVOPS: {
    core: [
      s("Docker", /\bdocker\b/i),
      s("Kubernetes", /\bkubernetes\b/i, /\bk8s\b/i, /\bhelm\b/i),
      s("AWS / GCP / Azure", /\baws\b/i, /\bgcp\b/i, /\bazure\b/i),
      s("CI/CD (GitHub Actions/Jenkins)", /\bci\/?cd\b/i, /\bgithub\s*actions\b/i, /\bjenkins\b/i, /\bgitlab\s*ci\b/i),
      s("Terraform / IaC", /\bterraform\b/i, /\bpulumi\b/i, /\bcloudformation\b/i),
      s("Linux & Shell Scripting", /\blinux\b/i, /\bbash\b/i, /\bshell\b/i),
      s("Nginx / Networking", /\bnginx\b/i, /\bdns\b/i, /\bvpc\b/i, /\bload\s*balanc/i),
    ],
    bonus: [
      s("Prometheus / Grafana", /\bprometheus\b/i, /\bgrafana\b/i, /\bdatadog\b/i),
      s("Ansible", /\bansible\b/i),
      s("Security / IAM / SSL", /\biam\b/i, /\bssl\b/i, /\btls\b/i),
      s("Python / Go", /\bpython\b/i, /\bgolang\b/i),
    ],
  },
  EMBEDDED: {
    core: [
      s("C / Embedded C", /\bembedded\s*c\b/i, /\bc\b(?![+#])/i),
      s("C++", /\bc\+\+\b/i),
      s("Microcontrollers (STM32/ESP32/ARM)", /\bstm32\b/i, /\besp32\b/i, /\barm\b/i, /\barduino\b/i, /\bavr\b/i),
      s("RTOS / FreeRTOS", /\bfreertos\b/i, /\brtos\b/i),
      s("Protocols (SPI/I2C/UART/CAN)", /\bspi\b/i, /\bi2c\b/i, /\buart\b/i, /\bcan\b/i, /\bmqtt\b/i),
      s("Firmware Debugging / Oscilloscope", /\bfirmware\b/i, /\bjtag\b/i, /\bswd\b/i, /\boscilloscope\b/i),
      s("PCB / KiCad / Altium", /\bpcb\b/i, /\bkicad\b/i, /\baltium\b/i, /\beagle\b/i),
    ],
    bonus: [
      s("Embedded Linux / Yocto", /\bembedded\s*linux\b/i, /\byocto\b/i, /\braspberry\s*pi\b/i),
      s("BLE / Wi-Fi / LoRa", /\bble\b/i, /\bbluetooth\b/i, /\blora\b/i),
      s("Python", /\bpython\b/i),
      s("Git", /\bgit\b/i),
    ],
  },
  QA: {
    core: [
      s("Playwright / Cypress / Selenium", /\bplaywright\b/i, /\bcypress\b/i, /\bselenium\b/i),
      s("API Testing (Postman / RestAssured)", /\bpostman\b/i, /\brest\s*assured\b/i, /\bapi\s*testing\b/i),
      s("Unit / Integration (Jest/Pytest/JUnit)", /\bjest\b/i, /\bpytest\b/i, /\bjunit\b/i, /\btestng\b/i),
      s("JavaScript / TypeScript / Python / Java", /\btypescript\b/i, /\bjavascript\b/i, /\bpython\b/i, /\bjava\b/i),
      s("CI/CD Test Pipelines", /\bci\/?cd\b/i, /\bgithub\s*actions\b/i, /\bjenkins\b/i),
      s("Regression / E2E / Test Plans", /\bregression\b/i, /\be2e\b/i, /\btest\s*(?:cases?|plans?|suites?)\b/i),
    ],
    bonus: [
      s("Performance (JMeter/k6)", /\bjmeter\b/i, /\bk6\b/i, /\bload\s*testing\b/i),
      s("Mobile QA (Appium)", /\bappium\b/i),
      s("Bug Tracking (Jira/Linear)", /\bjira\b/i, /\blinear\b/i),
      s("SQL", /\bsql\b/i),
    ],
  },
  DESIGN: {
    core: [
      s("Figma", /\bfigma\b/i),
      s("Design Systems / Components", /\bdesign\s*systems?\b/i, /\bcomponent\s*librar/i, /\bauto\s*layout\b/i),
      s("Prototyping & Wireframing", /\bprototyp/i, /\bwirefram/i),
      s("User Research & Usability Testing", /\buser\s*research\b/i, /\busability\b/i, /\buser\s*interviews?\b/i),
      s("UI / Visual Design & Typography", /\btypography\b/i, /\bvisual\s*design\b/i, /\bui\/?ux\b/i),
      s("Accessibility (WCAG)", /\baccessibility\b/i, /\bwcag\b/i, /\bcontrast\b/i),
    ],
    bonus: [
      s("HTML / CSS / Tailwind", /\bhtml\b/i, /\bcss\b/i, /\btailwind\b/i),
      s("Framer / Webflow", /\bframer\b/i, /\bwebflow\b/i),
      s("Case Studies / Portfolio", /\bcase\s*stud/i, /\bbehance\b/i, /\bdribbble\b/i),
    ],
  },
};

export interface CategoryBreakdown {
  key: "proof" | "roleMatch" | "ats" | "impact" | "basics";
  label: string;
  score: number;
  maxScore: number;
  status: "strong" | "fair" | "weak";
  note: string;
}

export interface ResumeFix {
  id: string;
  category: string;
  title: string;
  description: string;
  potentialGain: number;
  severity: "high" | "medium" | "low";
}

export interface ResumeAnalysisReport {
  overallScore: number;
  grade: "Strong" | "Needs Work" | "Critical Gaps";
  headline: string;
  summary: string;
  categories: CategoryBreakdown[];
  fixes: ResumeFix[];
  allTips: ResumeFix[];
  strengths: string[];
  roleMatch: {
    matchedCore: string[];
    matchedBonus: string[];
    missingCore: string[];
    coveragePercent: number;
  };
  wordingInsights: {
    strongVerbCount: number;
    metricCount: number;
    weakPhrases: { phrase: string; count: number; suggestion: string }[];
  };
  detectedLinks: {
    github: string[];
    liveDemos: string[];
    linkedin: string[];
    portfolio: string[];
  };
  meta: {
    fileType: "pdf" | "docx";
    pageCount: number;
    wordCount: number;
    targetRole: TargetRole;
    targetRoleLabel: string;
    experienceLevel: ExperienceTier;
    experienceLabel: string;
    hasMultipleColumns: boolean;
    tableCount: number;
    isScannedOrEmpty: boolean;
  };
}

const STRONG_VERBS = [
  "architected",
  "built",
  "engineered",
  "developed",
  "implemented",
  "designed",
  "deployed",
  "reduced",
  "improved",
  "optimized",
  "automated",
  "scaled",
  "launched",
  "migrated",
  "integrated",
  "resolved",
  "refactored",
  "created",
  "led",
  "shipped",
  "delivered",
  "accelerated",
  "cut",
  "eliminated",
];

const WEAK_PHRASES: { regex: RegExp; label: string; suggestion: string }[] = [
  {
    regex: /\bworked\s+on\b/gi,
    label: "Worked on",
    suggestion: 'Replace with "Built [feature] using [stack] that [measurable outcome]".',
  },
  {
    regex: /\bresponsible\s+for\b/gi,
    label: "Responsible for",
    suggestion: 'Replace with ownership verbs like "Owned", "Engineered", or "Delivered".',
  },
  {
    regex: /\bhelped\s+(?:with|in|to)\b/gi,
    label: "Helped with",
    suggestion: 'State your exact contribution: "Implemented X to cut Y by Z%".',
  },
  {
    regex: /\bassisted\s+(?:with|in)\b/gi,
    label: "Assisted in",
    suggestion: 'Use concrete action verbs: "Developed", "Automated", or "Integrated".',
  },
  {
    regex: /\btasked\s+with\b/gi,
    label: "Tasked with",
    suggestion: 'Describe what you shipped rather than what you were assigned.',
  },
  {
    regex: /\binvolved\s+in\b/gi,
    label: "Involved in",
    suggestion: 'Specify the exact module, API, or optimization you delivered.',
  },
];

function classifyLinks(urls: string[]) {
  const github: string[] = [];
  const linkedin: string[] = [];
  const liveDemos: string[] = [];
  const portfolio: string[] = [];

  for (const raw of urls) {
    const u = raw.toLowerCase();
    if (u.includes("github.com") || u.includes("gitlab.com") || u.includes("bitbucket.org")) {
      github.push(raw);
    } else if (u.includes("linkedin.com")) {
      linkedin.push(raw);
    } else if (
      /\.(vercel\.app|netlify\.app|onrender\.com|herokuapp\.com|github\.io|fly\.dev|railway\.app|web\.app)/i.test(u) ||
      u.includes("play.google.com") ||
      u.includes("apps.apple.com") ||
      u.includes("figma.com")
    ) {
      liveDemos.push(raw);
    } else if (!u.includes("w3.org") && !u.includes("schemas.") && !u.includes("adobe.com")) {
      portfolio.push(raw);
    }
  }

  return {
    github: Array.from(new Set(github)),
    linkedin: Array.from(new Set(linkedin)),
    liveDemos: Array.from(new Set(liveDemos)),
    portfolio: Array.from(new Set(portfolio)),
  };
}

function statusOf(score: number, max: number): "strong" | "fair" | "weak" {
  const ratio = score / max;
  if (ratio >= 0.75) return "strong";
  if (ratio >= 0.48) return "fair";
  return "weak";
}

export function analyzeResume(
  parsed: ParsedResume,
  targetRole: TargetRole,
  experienceLevel: ExperienceTier
): ResumeAnalysisReport {
  const roleLabel =
    TARGET_ROLES.find((r) => r.value === targetRole)?.label || targetRole;
  const expLabel =
    EXPERIENCE_LEVELS.find((e) => e.value === experienceLevel)?.label ||
    experienceLevel;

  const text = parsed.text;
  const lower = text.toLowerCase();
  const lines = parsed.lines;

  const links = classifyLinks(parsed.urls);
  const candidateFixes: ResumeFix[] = [];
  const strengths: string[] = [];

  // -------------------------------------------------------------------------
  // 1. PROOF OF WORK (30 pts)
  // -------------------------------------------------------------------------
  let proofScore = 0;
  const hasGithubProfileOrRepo = links.github.length > 0 || /\bgithub\.com\/[a-z0-9_-]+/i.test(text);
  const hasSpecificRepoLink = links.github.some((g) => /github\.com\/[^/]+\/[^/\s]+/i.test(g));
  const hasLiveDemo =
    links.liveDemos.length > 0 ||
    links.portfolio.length > 0 ||
    /\b(?:live\s*(?:demo|link|url|site)|deployed\s+(?:on|at))\b/i.test(text);

  const hasProjectsSection = /\b(?:projects?|personal\s+projects?|key\s+projects?|builds?)\b/i.test(text);
  const hasExperienceOrInternship = /\b(?:experience|intern(?:ship)?|employment|work\s+history|freelance|open[- ]source|hackathon)\b/i.test(text);

  // GitHub (max 8)
  if (hasSpecificRepoLink) {
    proofScore += 8;
    strengths.push("Includes direct GitHub repository links to verify your code.");
  } else if (hasGithubProfileOrRepo) {
    proofScore += 5;
    candidateFixes.push({
      id: "proof-repo-links",
      category: "Proof of Work",
      title: "Link specific project GitHub repos",
      description:
        "You included a GitHub profile, but linking 2–3 direct project repositories lets reviewers inspect your code in seconds.",
      potentialGain: 3,
      severity: "low",
    });
  } else {
    candidateFixes.push({
      id: "proof-no-github",
      category: "Proof of Work",
      title: "No GitHub profile or repository links",
      description:
        "Add your GitHub profile and direct repo links for your top projects so engineers/recruiters can verify code quality.",
      potentialGain: 8,
      severity: "high",
    });
  }

  // Live deployed links (max 9)
  if (links.liveDemos.length >= 2 || (links.liveDemos.length >= 1 && links.portfolio.length >= 1)) {
    proofScore += 9;
    strengths.push("Has live deployed project links recruiters can click and test.");
  } else if (hasLiveDemo) {
    proofScore += 5;
    candidateFixes.push({
      id: "proof-more-live",
      category: "Proof of Work",
      title: "Add live URLs to more projects",
      description:
        "Only 1 live/portfolio reference detected. Deploying a second project (Vercel/Render/Play Store) makes your proof much stronger.",
      potentialGain: 4,
      severity: "medium",
    });
  } else {
    candidateFixes.push({
      id: "proof-no-live",
      category: "Proof of Work",
      title: "No live deployed project link",
      description:
        "Add at least 1–2 deployed projects (live demo URL + clean GitHub README). Hiring teams prioritize clickable proof of work.",
      potentialGain: 9,
      severity: "high",
    });
  }

  // Projects depth (max 7)
  const techMentionInProjects =
    (text.match(/\b(?:github|live|demo|built|developed|architected|stack|tech)\b/gi) || []).length;
  if (hasProjectsSection && techMentionInProjects >= 4) {
    proofScore += 7;
  } else if (hasProjectsSection) {
    proofScore += 4;
    candidateFixes.push({
      id: "proof-project-depth",
      category: "Proof of Work",
      title: "Expand project architecture & stack details",
      description:
        "Your Projects section is light on implementation details. Mention the stack, core problem solved, and scale for each project.",
      potentialGain: 3,
      severity: "medium",
    });
  } else {
    candidateFixes.push({
      id: "proof-missing-projects",
      category: "Proof of Work",
      title: "Missing a dedicated Projects section",
      description:
        "Add a Projects section highlighting 2–3 shipped builds with stack, architecture decisions, and links.",
      potentialGain: 7,
      severity: "high",
    });
  }

  // Experience / Internships / OSS (max 6)
  if (hasExperienceOrInternship) {
    proofScore += 6;
  } else {
    candidateFixes.push({
      id: "proof-no-exp-signals",
      category: "Proof of Work",
      title: "Add internships, freelance, or OSS proof",
      description:
        "No internship, freelance, open-source PR, or hackathon experience detected. Even 1 freelance or OSS contribution boosts trust.",
      potentialGain: 6,
      severity: "medium",
    });
  }

  proofScore = Math.min(30, proofScore);

  // -------------------------------------------------------------------------
  // 2. ROLE MATCH (25 pts)
  // -------------------------------------------------------------------------
  const spec = ROLE_SKILLS[targetRole];
  const matchedCore: string[] = [];
  const missingCore: string[] = [];
  const matchedBonus: string[] = [];

  for (const item of spec.core) {
    if (item.patterns.some((p) => p.test(text))) {
      matchedCore.push(item.label);
    } else {
      missingCore.push(item.label);
    }
  }
  for (const item of spec.bonus) {
    if (item.patterns.some((p) => p.test(text))) {
      matchedBonus.push(item.label);
    }
  }

  const coreRatio = spec.core.length > 0 ? matchedCore.length / spec.core.length : 1;
  const bonusRatio = spec.bonus.length > 0 ? matchedBonus.length / spec.bonus.length : 1;
  const roleMatchScore = Math.min(
    25,
    Math.round(coreRatio * 19 + Math.min(1, bonusRatio * 1.25) * 6)
  );
  const coveragePercent = Math.round(coreRatio * 100);

  if (coreRatio >= 0.7) {
    strengths.push(
      `Strong ${roleLabel} skill coverage (${matchedCore.slice(0, 4).join(", ")}).`
    );
  }
  if (missingCore.length > 0) {
    const roleGap = 25 - roleMatchScore;
    candidateFixes.push({
      id: "role-missing-skills",
      category: "Role Match",
      title: `Missing key ${roleLabel} skills`,
      description: `Add or showcase hands-on work with: ${missingCore
        .slice(0, 4)
        .join(", ")}.`,
      potentialGain: Math.max(2, roleGap),
      severity: roleGap >= 10 ? "high" : "medium",
    });
  }

  // -------------------------------------------------------------------------
  // 3. ATS READABILITY (20 pts)
  // -------------------------------------------------------------------------
  let atsScore = 0;

  // Section headings (max 7)
  const sectionsFound = [
    /\b(?:skills?|technical\s+skills?|tech\s+stack)\b/i.test(text),
    /\b(?:projects?|work|experience|internships?)\b/i.test(text),
    /\b(?:education|academic|degree|b\.?tech|b\.?e\.?|b\.?sc|m\.?tech|mca)\b/i.test(text),
    /\b(?:summary|profile|objective|achievements?|certifications?)\b/i.test(text),
  ].filter(Boolean).length;

  atsScore += Math.min(7, sectionsFound * 2);
  if (sectionsFound <= 2) {
    candidateFixes.push({
      id: "ats-headings",
      category: "ATS Readability",
      title: "Use standard ATS section headings",
      description:
        'Use clear headings like "Experience", "Projects", "Skills", and "Education" so automated parsers classify sections reliably.',
      potentialGain: 7 - Math.min(7, sectionsFound * 2),
      severity: "medium",
    });
  }

  // Single-column & table check (max 7)
  if (parsed.isScannedOrEmpty) {
    atsScore = 2;
    candidateFixes.push({
      id: "ats-scanned",
      category: "ATS Readability",
      title: "Resume text could not be extracted cleanly",
      description:
        "This file looks scanned, image-based, or uses custom vector outlines (common in Canva/Figma exports). Re-export as a text-selectable single-column PDF or DOCX.",
      potentialGain: 16,
      severity: "high",
    });
  } else if (parsed.hasMultipleColumns || parsed.tableCount >= 2) {
    atsScore += 2;
    candidateFixes.push({
      id: "ats-multicolumn",
      category: "ATS Readability",
      title:
        parsed.tableCount >= 2
          ? "Table-heavy layout detected"
          : "Multi-column layout detected",
      description:
        "Many ATS parsers read multi-column or table-based templates (e.g., Canva) out of order. Switch to a clean single-column layout.",
      potentialGain: 5,
      severity: "high",
    });
  } else {
    atsScore += 7;
    strengths.push("Clean single-column structure that ATS parsers read in order.");
  }

  // Text hygiene & density (max 6)
  if (!parsed.isScannedOrEmpty) {
    if (parsed.garbageRatio < 0.04) {
      atsScore += 3;
    } else {
      atsScore += 1;
      candidateFixes.push({
        id: "ats-symbols",
        category: "ATS Readability",
        title: "Remove decorative icons or special glyphs",
        description:
          "Detected non-standard symbols/glyphs in extracted text. Replace icon bars or skill stars with plain text.",
        potentialGain: 2,
        severity: "low",
      });
    }

    const minWords = experienceLevel === "FRESHER" ? 180 : 250;
    if (parsed.wordCount >= minWords && parsed.wordCount <= 950) {
      atsScore += 3;
    } else if (parsed.wordCount < minWords) {
      atsScore += 1;
      candidateFixes.push({
        id: "ats-too-short",
        category: "ATS Readability",
        title: `Resume is too sparse (${parsed.wordCount} words)`,
        description: `Aim for ${minWords}–650 words explaining what you built, your stack, and measurable results.`,
        potentialGain: 2,
        severity: "medium",
      });
    } else {
      atsScore += 2;
      candidateFixes.push({
        id: "ats-too-dense",
        category: "ATS Readability",
        title: `Resume is wordy (${parsed.wordCount} words)`,
        description:
          "Trim filler bullets so recruiters can scan your strongest projects and impact in under 7 seconds.",
        potentialGain: 1,
        severity: "low",
      });
    }
  }

  atsScore = Math.min(20, atsScore);

  // -------------------------------------------------------------------------
  // 4. IMPACT WORDING (15 pts)
  // -------------------------------------------------------------------------
  let impactScore = 0;

  // Quantified metrics (numbers with impact units, excluding years like 2024/2025 or phone digits)
  const metricMatches =
    text.match(
      /\b\d+(?:\.\d+)?\+?\s*(?:%|ms|sec|s\b|x\b|k\b|m\b|(?:daily\s+|monthly\s+|active\s+|concurrent\s+)?(?:users?|requests?|rps|qps|hrs?|hours?|days?|clients?|projects?|downloads?|stars?))|(?:₹|\$)\s*\d+/gi
    ) || [];
  const metricCount = metricMatches.length;

  if (metricCount >= 4) {
    impactScore += 6;
    strengths.push(`Includes ${metricCount} quantified impact metrics.`);
  } else if (metricCount >= 2) {
    impactScore += 4;
    candidateFixes.push({
      id: "impact-more-metrics",
      category: "Impact Wording",
      title: "Add metrics to more project bullets",
      description: `Only ${metricCount} quantified metrics found. Add latency, user count, test coverage, or speedups (e.g., "Cut API latency by 38%").`,
      potentialGain: 2,
      severity: "medium",
    });
  } else {
    impactScore += 1;
    candidateFixes.push({
      id: "impact-no-metrics",
      category: "Impact Wording",
      title: "No measurable impact numbers",
      description:
        'Quantify outcomes using numbers: "Built a REST API serving 200+ daily users" or "Reduced query time from 800ms to 120ms".',
      potentialGain: 5,
      severity: "high",
    });
  }

  // Strong action verbs (max 5)
  const matchedVerbs = STRONG_VERBS.filter((v) =>
    new RegExp(`\\b${v}\\b`, "i").test(text)
  );
  const strongVerbCount = matchedVerbs.length;
  if (strongVerbCount >= 5) {
    impactScore += 5;
  } else if (strongVerbCount >= 2) {
    impactScore += 3;
    candidateFixes.push({
      id: "impact-verbs",
      category: "Impact Wording",
      title: "Start bullets with stronger action verbs",
      description:
        'Lead bullets with verbs like "Built", "Engineered", "Reduced", "Automated", or "Deployed".',
      potentialGain: 2,
      severity: "low",
    });
  } else {
    impactScore += 1;
    candidateFixes.push({
      id: "impact-weak-verbs",
      category: "Impact Wording",
      title: "Weak action-outcome phrasing",
      description:
        'Rewrite bullets using the "Built X with Y that achieved Z" pattern instead of listing duties.',
      potentialGain: 4,
      severity: "medium",
    });
  }

  // Weak passive phrases check (max 4)
  const detectedWeakPhrases: { phrase: string; count: number; suggestion: string }[] = [];
  let weakTotal = 0;
  for (const wp of WEAK_PHRASES) {
    const hits = text.match(wp.regex);
    if (hits && hits.length > 0) {
      weakTotal += hits.length;
      detectedWeakPhrases.push({
        phrase: wp.label,
        count: hits.length,
        suggestion: wp.suggestion,
      });
    }
  }

  if (weakTotal === 0) {
    impactScore += 4;
  } else if (weakTotal <= 2) {
    impactScore += 2;
    const topWeak = detectedWeakPhrases[0];
    candidateFixes.push({
      id: "impact-passive-some",
      category: "Impact Wording",
      title: `"${topWeak.phrase}" ×${topWeak.count} detected`,
      description: `${topWeak.suggestion}`,
      potentialGain: 2,
      severity: "low",
    });
  } else {
    const topWeak = detectedWeakPhrases[0];
    candidateFixes.push({
      id: "impact-passive-many",
      category: "Impact Wording",
      title: `Passive wording ("${topWeak.phrase}" ×${topWeak.count})`,
      description: `Found ${weakTotal} passive phrases across bullets. Say what you built and what it did: "Built a REST API used by 200 students".`,
      potentialGain: 4,
      severity: "medium",
    });
  }

  impactScore = Math.min(15, impactScore);

  // -------------------------------------------------------------------------
  // 5. BASICS (10 pts)
  // -------------------------------------------------------------------------
  let basicsScore = 0;
  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);
  const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{4,5}/.test(text);
  const hasLinkedinOrPortfolio =
    links.linkedin.length > 0 ||
    links.portfolio.length > 0 ||
    /\blinkedin\.com\/in\//i.test(lower);

  if (hasEmail) basicsScore += 3;
  else {
    candidateFixes.push({
      id: "basics-email",
      category: "Basics",
      title: "Missing clickable email address",
      description: "Include a professional email address clearly at the top of your resume.",
      potentialGain: 3,
      severity: "high",
    });
  }

  if (hasPhone) basicsScore += 2;
  else {
    candidateFixes.push({
      id: "basics-phone",
      category: "Basics",
      title: "Missing phone number",
      description: "Add a reachable phone number in the header so recruiters can call directly.",
      potentialGain: 2,
      severity: "medium",
    });
  }

  if (hasLinkedinOrPortfolio) basicsScore += 2;
  else {
    candidateFixes.push({
      id: "basics-linkedin",
      category: "Basics",
      title: "Add your LinkedIn or portfolio URL",
      description: "Include your LinkedIn profile URL in the contact header.",
      potentialGain: 2,
      severity: "low",
    });
  }

  const maxRecommendedPages =
    experienceLevel === "FRESHER" || experienceLevel === "ONE_TO_TWO_YEARS" ? 1 : 2;
  if (parsed.pageCount <= maxRecommendedPages) {
    basicsScore += 2;
  } else {
    basicsScore += 1;
    candidateFixes.push({
      id: "basics-pages",
      category: "Basics",
      title: `Trim length from ${parsed.pageCount} pages to ${maxRecommendedPages} page${maxRecommendedPages > 1 ? "s" : ""}`,
      description: `For ${expLabel}, a crisp ${maxRecommendedPages}-page resume keeps recruiter attention on your strongest work.`,
      potentialGain: 1,
      severity: "low",
    });
  }

  const hasPlaceholder = /\b(?:lorem\s+ipsum|your\s+name|insert\s+here|xxx+)\b/i.test(text);
  if (!hasPlaceholder && lines.length >= 8) {
    basicsScore += 1;
  } else if (hasPlaceholder) {
    candidateFixes.push({
      id: "basics-placeholder",
      category: "Basics",
      title: "Template placeholder text detected",
      description: "Remove leftover template placeholders before sharing with recruiters.",
      potentialGain: 1,
      severity: "high",
    });
  }

  basicsScore = Math.min(10, basicsScore);

  // -------------------------------------------------------------------------
  // TOTAL SCORE & GAP-FIRST DIAGNOSIS HEADLINE
  // -------------------------------------------------------------------------
  const overallScore = Math.min(
    100,
    proofScore + roleMatchScore + atsScore + impactScore + basicsScore
  );

  const categories: CategoryBreakdown[] = [
    {
      key: "proof",
      label: "Proof of Work",
      score: proofScore,
      maxScore: 30,
      status: statusOf(proofScore, 30),
      note:
        proofScore >= 22
          ? "Strong live projects & code links"
          : "Add live URLs & GitHub repos",
    },
    {
      key: "roleMatch",
      label: "Role Match",
      score: roleMatchScore,
      maxScore: 25,
      status: statusOf(roleMatchScore, 25),
      note: `${matchedCore.length}/${spec.core.length} core ${roleLabel} skills`,
    },
    {
      key: "ats",
      label: "ATS Readability",
      score: atsScore,
      maxScore: 20,
      status: statusOf(atsScore, 20),
      note: parsed.hasMultipleColumns
        ? "Multi-column / table layout risk"
        : "Clean parseable structure",
    },
    {
      key: "impact",
      label: "Impact Wording",
      score: impactScore,
      maxScore: 15,
      status: statusOf(impactScore, 15),
      note:
        metricCount >= 3
          ? `${metricCount} quantified results`
          : "Needs more measurable results",
    },
    {
      key: "basics",
      label: "Basics",
      score: basicsScore,
      maxScore: 10,
      status: statusOf(basicsScore, 10),
      note: `${parsed.pageCount} page${parsed.pageCount === 1 ? "" : "s"} · ${
        hasEmail && hasPhone ? "contact complete" : "missing contact info"
      }`,
    },
  ];

  // Sort fixes by highest potential point gain
  const sortedFixes = [...candidateFixes].sort(
    (a, b) => b.potentialGain - a.potentialGain
  );
  const topFixes = sortedFixes.slice(0, 3);
  const allTips = sortedFixes.slice(3);

  // Gap-first headline (never promise jobs or packages)
  let headline = "Recruiter-ready engineering resume";
  let summary =
    "Your resume pairs clear proof of work with strong role alignment and clean ATS structure.";

  if (parsed.isScannedOrEmpty) {
    headline = "ATS cannot read this file";
    summary =
      "No selectable text was extracted. Export your resume as a single-column text-based PDF or DOCX so recruiters and ATS tools can read it.";
  } else if (overallScore >= 85) {
    headline = "Recruiter-ready resume with strong proof";
    summary =
      "Your stack, live links, and measurable bullets read clearly in the first 7 seconds. Polish the minor items below to push closer to 100.";
  } else if (overallScore >= 80) {
    headline = "Strong resume, a few high-leverage upgrades left";
    summary =
      "You already clear most recruiter checks. Fixing the top items below can push your resume into the 90+ tier.";
  } else {
    const weakest = [...categories].sort(
      (a, b) => a.score / a.maxScore - b.score / b.maxScore
    )[0];
    const strongest = [...categories].sort(
      (a, b) => b.score / b.maxScore - a.score / a.maxScore
    )[0];

    if (weakest.key === "proof") {
      headline =
        strongest.key === "roleMatch" || roleMatchScore >= 15
          ? "Good skills, weak proof"
          : "Strong start, missing live proof";
      summary =
        "Recruiters can see skills listed, but need live deployed projects and clickable GitHub repos to trust them.";
    } else if (weakest.key === "ats") {
      headline = "Good experience, low ATS readability";
      summary =
        "Your content is solid, but layout complexity or missing standard headings could scramble how ATS software reads it.";
    } else if (weakest.key === "impact") {
      headline = "Solid stack, weak impact wording";
      summary =
        "Your tech stack fits the role, but bullets describe duties instead of what you built and the measurable result.";
    } else if (weakest.key === "roleMatch") {
      headline = `Strong foundation, missing ${roleLabel} depth`;
      summary = `Highlight more hands-on projects using core ${roleLabel} technologies so you pass technical screening faster.`;
    } else {
      headline = "Solid projects, tighten resume basics";
      summary =
        "Your core engineering work is strong — fix contact links or length so recruiters can reach you without friction.";
    }
  }

  if (strengths.length === 0) {
    strengths.push(
      `Successfully parsed ${parsed.wordCount} words across ${parsed.pageCount} page${parsed.pageCount === 1 ? "" : "s"}.`
    );
  }

  const grade: ResumeAnalysisReport["grade"] =
    overallScore >= 80 ? "Strong" : overallScore >= 55 ? "Needs Work" : "Critical Gaps";

  return {
    overallScore,
    grade,
    headline,
    summary,
    categories,
    fixes: topFixes,
    allTips,
    strengths: strengths.slice(0, 4),
    roleMatch: {
      matchedCore,
      matchedBonus,
      missingCore,
      coveragePercent,
    },
    wordingInsights: {
      strongVerbCount,
      metricCount,
      weakPhrases: detectedWeakPhrases,
    },
    detectedLinks: links,
    meta: {
      fileType: parsed.fileType,
      pageCount: parsed.pageCount,
      wordCount: parsed.wordCount,
      targetRole,
      targetRoleLabel: roleLabel,
      experienceLevel,
      experienceLabel: expLabel,
      hasMultipleColumns: parsed.hasMultipleColumns,
      tableCount: parsed.tableCount,
      isScannedOrEmpty: parsed.isScannedOrEmpty,
    },
  };
}
