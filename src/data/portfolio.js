/**
 * ============================================================
 *  YOUR PORTFOLIO CONTENT — edit this file only.
 * ============================================================
 *  Every section on the site reads from this object.
 *  - Add/remove items in any array and the site adapts.
 *  - Set an array to [] to hide that section entirely.
 *  - Colours for the whole site live in `theme` at the bottom.
 */

const portfolio = {
  // ---------- Basics ----------
  name: "Abhijeet Karmakar",
  shortName: "AK", // nav logo + preloader
  role: "Senior Data Engineer @ Visa",
  // Words that cycle in the hero: "I build ___"
  rotatingWords: [
    "billion-row pipelines",
    "LLM / RAG platforms",
    "low-latency APIs",
    "reactive microservices",
  ],
  tagline:
    "Turning transactions into intelligence — from your Uber ride to your DoorDash order, I see the signal in the noise.",
  location: "Bengaluru, India",
  email: "abhijeetkarmakar1920@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" (drop the file in /public). Empty = hidden.
  availableForWork: true, // shows the pulsing green dot

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/abhijeet-karmakar-4a47a6224/" },
    { label: "GitHub", url: "https://github.com/abhij33t99" },
    { label: "LeetCode", url: "https://leetcode.com/" }, // TODO: add your LeetCode username
    { label: "macOS Portfolio", url: "https://abhij33t99.github.io/MacOSportfolio/" },
  ],

  // ---------- About (revealed word-by-word on scroll) ----------
  about:
    "I'm a backend & data engineer who builds systems that move at the scale of global payments. At Visa I architect personalization pipelines over a billion cardholder records and an LLM-powered decisioning platform. Before that I modernised banking microservices for Citi at LTIMindtree and Sapiens. I care about throughput, latency, clean architecture — and I'm a LeetCode Knight on the side.",

  stats: [
    // `value` counts up when scrolled into view; `suffix` is appended.
    { value: 4, suffix: "+", label: "Years engineering" },
    { value: 1, suffix: "B+", label: "Records processed" },
    { value: 23, suffix: "", label: "Production REST APIs" },
    { value: 2000, suffix: "+", label: "LeetCode rating" },
  ],

  // ---------- Skills (marquee + grouped grid) ----------
  skills: [
    { group: "Languages", items: ["Java", "Scala", "Python", "TypeScript", "SQL", "Shell"] },
    { group: "Data", items: ["Apache Spark", "Hadoop", "Hive / Parquet", "Kafka", "Azure Cosmos DB", "SQL Server", "Oracle"] },
    { group: "Backend", items: ["Spring Boot", "Spring WebFlux", "Spring AI", "FastAPI", "Jakarta EE", "REST APIs", "Microservices"] },
    { group: "AI / ML", items: ["LLMs", "RAG", "Policy-driven decisioning"] },
    { group: "Cloud & Ops", items: ["Azure", "Docker", "Kubernetes", "OpenShift", "Grafana", "OpenSearch", "CI/CD"] },
    { group: "Frontend", items: ["React", "Angular"] },
  ],

  // ---------- Highlights (big tilt cards in the horizontal-scroll section) ----------
  // Swap these for personal projects any time. `link` / `repo` are optional.
  projects: [
    {
      title: "Billion-Row Personalization",
      description:
        "High-throughput Spark pipelines on Cosmos DB and Hive/Parquet processing 1B+ global cardholder behaviour records across 11 production signals.",
      tags: ["Apache Spark", "Cosmos DB", "Hive", "Parquet"],
      metric: "1B+ records",
      gradient: ["#7c5cff", "#06b6d4"],
    },
    {
      title: "LLM / RAG Decisioning Platform",
      description:
        "Enterprise platform automating client onboarding and signal eligibility — turning archetypes, MCG categories, consent and governance rules into a policy-driven framework.",
      tags: ["LLM", "RAG", "Python", "FastAPI"],
      metric: "Policy → AI",
      gradient: ["#f43f5e", "#f59e0b"],
    },
    {
      title: "Card-ID Issuer Integration",
      description:
        "Led delivery of Visa's first card-ID-based issuer client with a new aggregation tier, holding sub-100ms latency for 50-card batches in CEMEA.",
      tags: ["Java", "Spring Boot", "Kafka"],
      metric: "<100ms",
      gradient: ["#10b981", "#3b82f6"],
    },
    {
      title: "Composite Query Strategy",
      description:
        "A 3-phase composite query approach in Cosmos DB that cut pipeline boilerplate by 40%, alongside 23 REST APIs and 10 zero-downtime data models.",
      tags: ["Cosmos DB", "REST", "Data Modeling"],
      metric: "−40%",
      gradient: ["#ec4899", "#8b5cf6"],
    },
    {
      title: "Zero-Downtime SHA-256 Migration",
      description:
        "Migrated MD5 → SHA-256 in production behind runtime feature flags, with end-to-end Grafana/OpenSearch observability and 20+ alerts.",
      tags: ["Security", "Grafana", "OpenSearch"],
      metric: "0 downtime",
      gradient: ["#c8ff3d", "#10b981"],
    },
  ],

  // ---------- Experience (newest first) ----------
  experience: [
    {
      company: "Visa",
      role: "Senior Data Engineer",
      period: "Mar 2026 — Present",
      location: "Bengaluru",
      points: [
        "Architected billion-row personalization pipelines with Spark, Cosmos DB and Hive/Parquet.",
        "Built an enterprise LLM/RAG decisioning platform for client onboarding & signal eligibility.",
        "Designed 23 production REST APIs and 10 data models with zero-downtime migrations.",
        "Delivered Visa's first card-ID-based issuer client at <100ms latency.",
      ],
      tech: ["Spark", "Cosmos DB", "Java", "FastAPI", "Kafka", "React"],
    },
    {
      company: "Sapiens",
      role: "Developer",
      period: "Apr 2025 — Feb 2026",
      location: "Bengaluru",
      points: [
        "Fixed API timeouts with pagination, bringing latency down to 500ms; resolved 20+ critical bugs.",
        "Modernised legacy services via the Strangler Pattern — new microservice handles 40% of traffic.",
        "Automated comparative testing with CDC and AOP across versions and databases.",
      ],
      tech: ["Java 21", "Spring AI", "Jakarta EE", "SQL Server", "Spark"],
    },
    {
      company: "LTIMindtree",
      role: "Senior Software Engineer · Citi Netting Engine",
      period: "Dec 2022 — Mar 2025",
      location: "India",
      points: [
        "Set up CI/CD on Red Hat OpenShift for auto-build and on-demand deploys.",
        "Implemented reactive Kafka consumers and publishers for async messaging.",
        "Automated DB purge jobs to minimise storage.",
      ],
      tech: ["Java 21", "WebFlux", "Kafka", "Kubernetes", "Docker"],
    },
    {
      company: "LTI — Larsen & Toubro Infotech",
      role: "Senior SWE · Citi Global Cash Management",
      period: "Jul 2022 — Nov 2022",
      location: "India",
      points: [
        "Migrated 10+ microservices to Spring Boot 3 / Java 17.",
        "20% faster responses after moving to Spring WebFlux.",
        "Deployed Spring Cloud Gateway for rate limiting & DDoS protection; resolved 50+ critical issues.",
      ],
      tech: ["Java 17", "Spring Boot", "Angular", "Oracle"],
    },
  ],

  // ---------- Education & Certifications ----------
  education: [
    {
      school: "Techno Main — Salt Lake",
      degree: "B.Tech, Computer Science",
      period: "2018 — 2022",
    },
  ],
  certifications: [
    "Oracle Certified Professional, Java SE 11 Developer",
    "Microsoft Certified: Azure Fundamentals",
    "100 Days of Code: The Complete Python Pro Bootcamp",
  ],

  // ---------- Theme ----------
  theme: {
    accent: "#c8ff3d", // main highlight colour
    accent2: "#7c5cff", // secondary glow colour
  },
};

export default portfolio;
