/**
 * All site content lives here. Edit this file to change any text on the site —
 * no component changes needed.
 */

export type NavItem = { label: string; href: `#${string}` };

export type Experience = {
  company: string;
  role: string;
  location?: string;
  period: string;
  /** Short focus tags shown next to the role. */
  focus: string[];
  /** Bullets, optionally grouped under a small heading. */
  groups: { title?: string; items: string[] }[];
};

export type Stat = { value: string; label: string };

export type Pillar = {
  title: string;
  text: string;
  icon: "users" | "bot" | "shield" | "layers" | "flow";
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: "bot" | "search" | "git" | "scale" | "shield" | "chart" | "phone" | "command" | "plug" | "spark";
  /** Your part in it, shown as a small label. */
  role: string;
  featured?: boolean;
  /** Extra points, shown only on featured (wide) cards. */
  highlights?: string[];
  /** Which group the card is shown in. */
  group: "ai" | "platform";
};

export type WorkflowStep = { title: string; text: string; tool: string };

export type SkillGroup = { group: string; items: string[] };

export type Profile = {
  site: {
    /** Public URL of the site. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
    url: string;
    title: string;
    description: string;
    keywords: string[];
  };
  name: string;
  initials: string;
  headline: string;
  subline: string;
  badges: string[];
  location: string;
  links: {
    resume: string;
    linkedin: string;
    email: string;
  };
  nav: NavItem[];
  availability: string;
  /** Short chips shown above the name. */
  focus: string[];
  /** Lines of the illustrative agent run in the hero terminal. */
  agentRun: { status: "run" | "ok" | "done"; text: string }[];
  aiWorkflow: {
    intro: string;
    steps: WorkflowStep[];
    note: string;
  };
  /** Key/value lines for the summary card in the hero. */
  snapshot: { key: string; value: string }[];
  stats: Stat[];
  about: string;
  leadership: Pillar[];
  experience: Experience[];
  projects: Project[];
  projectsNote: string;
  skills: SkillGroup[];
  education: string[];
  sectionTitles: {
    about: string;
    aiWorkflow: string;
    leadership: string;
    experience: string;
    projects: string;
    projectsAi: string;
    projectsPlatform: string;
    skills: string;
    education: string;
  };
  contact: { title: string; blurb: string };
};

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const profile: Profile = {
  site: {
    url: siteUrl,
    title: "Muhammad Haris Zubair — Senior Software Engineer & Team Lead",
    description:
      "Senior engineer and team lead building production AI agents and leading an AI-native team (AI-DLC, agentic coding), with 10+ years in PHP/Laravel, React and MySQL. Open to relocating to the US.",
    keywords: [
      "Muhammad Haris Zubair",
      "Senior Software Engineer",
      "Team Lead",
      "Full-stack",
      "PHP",
      "Laravel",
      "React",
      "MySQL",
      "AI agents",
      "Agentic coding",
      "AI-DLC",
      "RAG",
      "Claude API",
    ],
  },

  name: "Muhammad Haris Zubair",
  initials: "HZ",
  headline: "Senior Software Engineer & Team Lead",
  subline:
    "10+ years building PHP/Laravel, React and MySQL platforms, now building production AI agents (RAG, LLM workflows, automated PR review). My team ships through an AI-driven development lifecycle: specs first, agents build and review, engineers steer.",
  badges: [
    "Based in Pakistan · Open to relocating to the US",
    "Available for H-1B sponsorship (2027)",
  ],
  location: "Pakistan",

  links: {
    resume: "/resume.pdf",
    linkedin: "https://www.linkedin.com/in/haris-zubair/",
    email: "haris.zubair@outlook.com",
  },

  nav: [
    { label: "AI workflow", href: "#ai-workflow" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  availability: "Open to US roles",

  focus: ["AI-DLC", "Agentic coding", "Production AI agents", "Spec-driven development"],

  agentRun: [
    { status: "run", text: "pulse run --ticket" },
    { status: "ok", text: "ticket analyzed · club database mapped" },
    { status: "ok", text: "problem identified" },
    { status: "ok", text: "pull request created" },
    { status: "ok", text: "PR review · high/critical issues fixed" },
    { status: "ok", text: "QA review passed" },
    { status: "done", text: "ready to merge" },
  ],

  aiWorkflow: {
    intro:
      "We follow an AI-driven development lifecycle (AI-DLC), so engineers spend far less time hand-writing code in the IDE. Work moves through specs, agents and reviews, and people own the decision at every gate.",
    steps: [
      {
        title: "Spec",
        text: "Work starts as a spec or a support ticket. Specs go through review and an approval gate.",
        tool: "OpenSpec",
      },
      {
        title: "Agent builds",
        text: "An agent turns the approved spec or ticket into a pull request.",
        tool: "CRAFT · Pulse",
      },
      {
        title: "AI review",
        text: "An agent reviews the PR and fixes high and critical issues.",
        tool: "AI code review",
      },
      {
        title: "QA review",
        text: "QA review runs on the change before it moves on.",
        tool: "QA workflow",
      },
      {
        title: "Ready to merge",
        text: "The PR is marked ready to merge for the team's sign-off.",
        tool: "GitHub",
      },
    ],
    note: "Engineers stay in the loop: they write and approve specs, assign PR reviews and QA, and verify before anything ships.",
  },

  snapshot: [
    { key: "role", value: "Senior Software Developer / Team Lead" },
    { key: "company", value: "Jonas Sports UK (remote)" },
    { key: "platform", value: "~50 UK football clubs · 10–15 servers" },
    { key: "building", value: "Production AI agents" },
    { key: "stack", value: "PHP · Laravel · React · MySQL" },
    { key: "location", value: "Pakistan → open to US relocation" },
  ],

  stats: [
    { value: "10+", label: "years building production software" },
    { value: "~50", label: "UK football clubs on the platform I lead" },
    { value: "~3,300", label: "files indexed in my codebase RAG pipeline" },
    { value: "~260", label: "app areas in the Back-Office AI Assistant's knowledge base" },
  ],

  leadership: [
    {
      title: "Lead an AI-native team",
      text: "Helped the team adopt AI-DLC. Onboard colleagues to the AI tools, assign PR reviews and QA, and report weekly to senior leadership.",
      icon: "users",
    },
    {
      title: "Build production agents",
      text: "Pulse support agent, the Back-Office AI Assistant, and CRAFT for turning approved specs into pull requests.",
      icon: "bot",
    },
    {
      title: "Agentic delivery",
      text: "Tickets and specs flow to a merge-ready PR through agent build, AI review and QA review, with people at every gate.",
      icon: "flow",
    },
    {
      title: "Own security",
      text: "Leading the team's part of a platform-wide API lockdown: auth gaps closed, tokens rotated, access reset on every server.",
      icon: "shield",
    },
  ],

  about:
    "Senior software engineer and team lead with 10+ years across the whole stack, from API design and security to DevOps. I lead development of an e-commerce, website and retail CRM platform used by around 50 UK football clubs, hosted across 10–15 production servers, and I build in-house AI tools that let support and engineering teams move faster. I mentor developers, run code reviews, and report weekly to senior leadership. I helped the team move to an AI-driven development lifecycle, where agents do most of the coding and reviewing and engineers set direction and check the results.",

  experience: [
    {
      company: "Jonas Sports UK",
      role: "Senior Software Developer / Team Lead",
      location: "Remote",
      period: "2022 – Present",
      focus: ["Team lead", "AI-DLC", "AI agents", "API security", "Integrations"],
      groups: [
        {
          title: "AI & automation",
          items: [
            "Built Pulse, an in-house AI support agent for Zoho tickets that maps each conversation to the right club's database and answers from live reports and data.",
            "Designed Pulse's self-learning loop: users rate answers Correct / Partial / Wrong with reasons; confirmed fixes become approved docs, cutting token use and response time.",
            "Extended Pulse into a ticket-to-merge pipeline: when a ticket is raised, Pulse analyzes it, works out the problem, creates the PR, runs the PR review and QA review, and marks the PR ready to merge.",
            "Built a RAG pipeline over the legacy PHP/React codebase (~3,300 indexed files) with n8n, PostgreSQL/pgvector, Ollama embeddings and the Claude API.",
            "Maintain CRAFT, an internal tool that turns approved specs into pull requests, and am building a Craft agent as an extension to Pulse.",
            "Leading the design of the Jonas Back-Office AI Assistant: a knowledge base covering around 260 areas of the application answers how-to questions, and staff can carry out any back-office task with plain-language commands.",
          ],
        },
        {
          title: "Leadership & platform",
          items: [
            "Lead development of the e-commerce, website and retail CRM platform used by ~50 UK football clubs across 10–15 production servers.",
            "Owned the Withdrawal Dashboard (cancellations and returns) end to end using spec-driven development.",
            "Helped the team adopt an AI-driven development lifecycle (AI-DLC): assign PR reviews and QA, onboard colleagues to the AI tools, and write weekly R&D reports for senior leadership.",
          ],
        },
        {
          title: "Security & integrations",
          items: [
            "Leading the team's part of a platform-wide API security lockdown: closed REST API auth gaps, rotated customer and partner API tokens, reset access on every server.",
            "Wrote the APIs connecting tills and SymPos Go with the back office and third-party marketplaces; delivered integrations with Microsoft Dynamics GP (ERP), Apple Pay and Google Pay, courier companies and SSO.",
          ],
        },
      ],
    },
    {
      company: "Supreme Court of Pakistan",
      role: "IT Assistant",
      period: "2016 – 2022",
      focus: ["Laravel", "Flutter mobile", "Biometric integration", "Team supervision"],
      groups: [
        {
          items: [
        "Conceived and built the core Laravel application, the e-Case Flow Management System (e-CFMS); recognised with a certificate of excellence.",
        "Developed and maintained the official Flutter mobile app, with real-time court proceedings, real-time case results, task scheduling and QR code search.",
        "Built a Diary Registration System integrated with NADRA's BioVeriSys biometric verification.",
        "Deployed the Git server, designed SQL/NoSQL databases, supervised and trained junior staff.",
          ],
        },
      ],
    },
    {
      company: "HOB Solutions",
      role: "Manager IT",
      period: "2015 – 2016",
      focus: ["PHP", "Release management"],
      groups: [
        {
          items: [
            "Built websites and web applications in core PHP; managed staging/production releases for local and international clients.",
          ],
        },
      ],
    },
  ],

  projects: [
    {
      title: "Pulse — AI support agent",
      description:
        "Answers Zoho support tickets from each club's live data, learns from rated answers, and takes tickets through to a merge-ready PR.",
      tags: ["Claude API", "RAG", "pgvector", "PHP", "React"],
      icon: "bot",
      role: "Built & own",
      group: "ai",
      featured: true,
      highlights: [
        "Maps each ticket to the right club's database and answers from live reports and data",
        "Self-learning loop: answers rated Correct / Partial / Wrong; confirmed fixes become approved docs",
        "Ticket-to-merge automation: analyzes the ticket, creates the PR, runs PR review and QA review",
      ],
    },
    {
      title: "CRAFT — spec to pull request",
      description:
        "Internal agentic-coding tool: a spec passes an approval gate, then CRAFT turns it into a pull request. Now being extended as a Craft agent inside Pulse.",
      tags: ["Agentic coding", "Spec-driven", "GitHub"],
      icon: "spark",
      role: "Maintain",
      group: "ai",
    },
    {
      title: "Back-Office AI Assistant",
      description:
        "Lets club staff use the Jonas back office in plain language: it answers how-to questions and carries out back-office tasks from simple commands.",
      tags: ["AI agents", "Knowledge base", "Natural-language actions"],
      icon: "command",
      role: "Leading design",
      group: "ai",
      featured: true,
      highlights: [
        "Knowledge base covering around 260 areas of the application",
        "Answers how-to questions for club staff",
        "Can do any task the back office can do, from a plain-language command",
      ],
    },
    {
      title: "RAG pipeline over a legacy codebase",
      description:
        "Indexes ~3,300 files of a legacy PHP/React codebase so engineers and support can query it in plain language.",
      tags: ["n8n", "PostgreSQL/pgvector", "Ollama", "Python"],
      icon: "search",
      role: "Built",
      group: "ai",
    },
    {
      title: "Till, ERP, payment & courier integrations",
      description:
        "Connected the platform to the systems around it: tills and SymPos Go with the back office, Microsoft Dynamics GP (ERP), Apple Pay and Google Pay, courier companies, third-party marketplaces and SSO.",
      tags: ["REST APIs", "Dynamics GP", "Apple Pay / Google Pay", "POS / tills", "Couriers"],
      icon: "plug",
      role: "Built",
      group: "platform",
    },
    {
      title: "API security lockdown",
      description:
        "Platform-wide hardening: closed REST API auth gaps, rotated customer and partner API tokens, reset access on every server.",
      tags: ["REST APIs", "auth", "token rotation"],
      icon: "shield",
      role: "Leading team part",
      group: "platform",
    },
    {
      title: "e-CFMS (Supreme Court of Pakistan)",
      description:
        "The court's core e-Case Flow Management System in Laravel, which made the Court's operations more efficient. Recognised with a certificate of excellence.",
      tags: ["Laravel", "MySQL"],
      icon: "scale",
      role: "Conceived & built",
      group: "platform",
    },
    {
      title: "Supreme Court mobile app",
      description:
        "The official Flutter mobile app, with real-time court proceedings, real-time case results, task scheduling and QR code search.",
      tags: ["Flutter", "Dart", "Mobile"],
      icon: "phone",
      role: "Developed & maintained",
      group: "platform",
    },
  ],
  projectsNote:
    "Internal tools — code is proprietary; happy to walk through architecture in an interview.",

  skills: [
    {
      group: "AI & automation",
      items: [
        "Agentic coding",
        "AI-DLC",
        "Claude API",
        "Headless Claude",
        "AI agents",
        "RAG",
        "pgvector",
        "Ollama",
        "n8n",
        "prompt engineering",
        "AI code review",
      ],
    },
    {
      group: "Backend",
      items: ["PHP", "Laravel", "CodeIgniter", "Python", "REST APIs", "API integration", "SSO"],
    },
    {
      group: "Frontend & mobile",
      items: ["React", "Vue.js", "Flutter/Dart", "HTML/CSS", "Bootstrap", "jQuery"],
    },
    {
      group: "Data",
      items: ["MySQL", "PostgreSQL", "SQL Server", "Power BI"],
    },
    {
      group: "DevOps",
      items: ["Linux", "Docker", "Ansible", "Git/GitHub", "server administration"],
    },
    {
      group: "Practices",
      items: [
        "API security",
        "spec-driven development (OpenSpec)",
        "AI-driven development lifecycle",
        "Agile/Scrum",
        "Jira/Confluence",
      ],
    },
  ],

  education: [
    "Bachelor's degree, Electrical (Computer) Engineering — COMSATS Institute of Information Technology, 2014",
    "Cisco Certified Network Associate (CCNA), 2015 — scored 100%",
    "Certificate of excellence from the IT Affairs Committee, Supreme Court of Pakistan, for e-CFMS",
    "Co-author, “LPCH and UDLPCH: Location-Aware Routing Techniques in WSNs”, IEEE BWCCA'13, Compiègne, France",
  ],

  sectionTitles: {
    about: "An engineering lead who builds with agents",
    aiWorkflow: "How my team ships with AI",
    leadership: "How I lead",
    experience: "Where I've worked",
    projects: "Agents & systems I've built",
    projectsAi: "AI agents & automation",
    projectsPlatform: "Platform & product",
    skills: "What I work with",
    education: "Education & achievements",
  },

  contact: {
    title: "Let's talk",
    blurb:
      "Open to senior engineering and team lead roles with US companies, and to relocating to the US. The fastest way to reach me is email.",
  },
};
