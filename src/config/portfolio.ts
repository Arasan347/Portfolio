export interface ProjectItem {
  id: string;
  missionCode: string;
  title: string;
  subtitle: string;
  status: string;
  accentColor: "pink" | "cyan" | "orange" | "purple";
  description: string;
  architectureOverview: {
    summary: string;
    layers: { label: string; detail: string }[];
  };
  technologies: string[];
  challenges: string[];
  implementationDetails: string[];
  githubUrl: string;
  demoUrl?: string;
  screenshots: {
    title: string;
    caption: string;
    placeholderTag: string;
  }[];
}

export interface SkillGroup {
  index: string;
  category: string;
  accent: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  status: string;
  description: string;
  credentialUrl?: string;
  imageUrl?: string;
  accentColor: "pink" | "orange" | "cyan" | "yellow";
}

export const portfolioConfig = {
  profile: {
    name: "Arasan",
    role: "DevOps Engineer",
    location: "India",
    availability: {
      active: true,
      label: "Open to DevOps & Platform Engineering collaborations",
    },
    email: "arasan.devops@example.com",
    githubUrl: "https://github.com/arasan",
    linkedinUrl: "https://www.linkedin.com/in/arasan",
    resumeUrl: "/resume.pdf",
  },

  hero: {
    heading: "BUILDING THE FUTURE, ONE DEPLOYMENT AT A TIME.",
    supportingText:
      "DevOps Engineer | AWS | Kubernetes | Terraform | Automation | Agentic AI",
    intro:
      "I'm an engineer passionate about cloud infrastructure, automation and building reliable systems. I enjoy turning complex infrastructure challenges into practical engineering solutions.",
  },

  about: {
    eyebrow: "01 // THE STORY",
    heading: "Engineering reliable systems with a builder's mindset.",
    paragraphs: [
      "I'm a BTech engineering graduate currently working at Accenture, where my day-to-day sits at the intersection of software development, DevOps, and SRE-related engineering.",
      "What draws me to infrastructure work is the craft of making complex systems predictable. Whether it's provisioning cloud environments, tightening CI/CD feedback loops, or keeping Kubernetes workloads healthy, I like solving problems that make engineering teams faster and systems calmer.",
      "Lately, I've been focused on AWS, Kubernetes, Terraform, platform engineering, and AI-driven operations—building practical projects that explore how agentic AI can assist with real infrastructure workflows.",
    ],
    timeline: [
      {
        label: "BTech Engineering Graduate",
        detail: "Built foundations in computer science, systems, and software engineering.",
      },
      {
        label: "Accenture — DevOps & SRE Engineering",
        detail: "Working across cloud infrastructure, automation, observability, and operational reliability.",
      },
      {
        label: "Current Focus",
        detail: "Developing practical engineering projects in Agentic AI Ops and Internal Developer Platforms.",
      },
    ],
  },

  skills: {
    eyebrow: "02 // MY ARSENAL",
    heading: "Tools of the trade.",
    subheading:
      "Grouped by how I design, ship, observe, and automate modern cloud systems.",
    groups: [
      {
        index: "01",
        category: "Cloud",
        accent: "#FF8757",
        items: ["AWS", "EC2", "S3", "IAM", "VPC", "EKS", "ECS", "RDS"],
      },
      {
        index: "02",
        category: "Containers & Orchestration",
        accent: "#35D4D0",
        items: ["Docker", "Kubernetes", "Helm"],
      },
      {
        index: "03",
        category: "Infrastructure as Code",
        accent: "#8956D8",
        items: ["Terraform"],
      },
      {
        index: "04",
        category: "CI/CD",
        accent: "#FF4F9A",
        items: ["Jenkins", "GitHub Actions"],
      },
      {
        index: "05",
        category: "GitOps",
        accent: "#FFE09A",
        items: ["Argo CD"],
      },
      {
        index: "06",
        category: "Monitoring",
        accent: "#FF8757",
        items: ["Prometheus", "Grafana"],
      },
      {
        index: "07",
        category: "Development",
        accent: "#35D4D0",
        items: ["Python", "JavaScript", "Node.js", "React"],
      },
      {
        index: "08",
        category: "AI",
        accent: "#FF4F9A",
        items: ["LLMs", "Agentic AI", "AI-powered Automation"],
      },
    ] as SkillGroup[],
  },

  projects: {
    eyebrow: "03 // MISSION SELECT",
    heading: "Featured Engineering Missions.",
    subheading:
      "Practical systems I am actively designing and building to solve real DevOps and platform engineering problems.",
    items: [
      {
        id: "nexusops-ai",
        missionCode: "MISSION 01",
        title: "NEXUSOPS AI",
        subtitle: "Agentic AI-Powered DevOps & Kubernetes Operations Platform",
        status: "In Active Development",
        accentColor: "pink",
        description:
          "An AI-powered DevOps platform focused on agentic automation, Kubernetes operations, infrastructure monitoring and intelligent troubleshooting.",
        architectureOverview: {
          summary:
            "Designed as a modular control plane connecting telemetry ingestion, LLM-backed reasoning agents, and guarded Kubernetes execution workflows.",
          layers: [
            {
              label: "Telemetry & Signals",
              detail:
                "Collects cluster metrics, pod events, and alert states from Prometheus and Kubernetes APIs.",
            },
            {
              label: "Agentic Reasoning Layer",
              detail:
                "Python-based LLM agents correlate symptoms, inspect logs/events, and propose structured remediation steps.",
            },
            {
              label: "Execution & Observability",
              detail:
                "Containerized services running on AWS & Kubernetes with Grafana dashboards for system visibility.",
            },
          ],
        },
        technologies: [
          "Python",
          "AI/LLMs",
          "Kubernetes",
          "Docker",
          "AWS",
          "Prometheus",
          "Grafana",
        ],
        challenges: [
          "Structuring LLM agent outputs so diagnostic suggestions remain grounded in live cluster telemetry rather than guesswork.",
          "Designing safe operational boundaries between automated root-cause analysis and cluster-mutating actions.",
          "Correlating Prometheus metric anomalies with Kubernetes pod lifecycle events in a clean, low-latency workflow.",
        ],
        implementationDetails: [
          "Modular Python backend orchestrating tool-calling agents for Kubernetes inspection and log summarization.",
          "Containerized deployment architecture packaged with Docker for consistent local and AWS cluster execution.",
          "Integrated Prometheus scraping and Grafana visualization panels to track workload health and operational signals.",
        ],
        githubUrl: "https://github.com/arasan/nexusops-ai",
        demoUrl: "",
        screenshots: [
          {
            title: "Telemetry & Incident Triage Flow",
            caption: "Architecture view of Prometheus signal ingestion and agent diagnostic pipeline.",
            placeholderTag: "ARCH // TELEMETRY_PIPELINE",
          },
          {
            title: "Cluster Health & Observability View",
            caption: "Grafana-backed metrics correlation paired with Kubernetes state inspection.",
            placeholderTag: "UI // OBSERVABILITY_PANEL",
          },
        ],
      },
      {
        id: "internal-developer-platform",
        missionCode: "MISSION 02",
        title: "INTERNAL DEVELOPER PLATFORM",
        subtitle: "Self-Service Onboarding, IaC Provisioning & GitOps Delivery",
        status: "In Active Development",
        accentColor: "cyan",
        description:
          "A self-service developer platform designed to simplify application onboarding, infrastructure provisioning and Kubernetes deployment.",
        architectureOverview: {
          summary:
            "Combines a Backstage developer portal with automated Terraform provisioning, GitHub Actions CI pipelines, and Argo CD GitOps reconciliation.",
          layers: [
            {
              label: "Developer Portal",
              detail:
                "Backstage software templates standardize service scaffolding, metadata, and onboarding workflows.",
            },
            {
              label: "Provisioning & CI",
              detail:
                "Terraform modules define AWS infrastructure while GitHub Actions automates build, validation, and container publishing.",
            },
            {
              label: "GitOps Continuous Delivery",
              detail:
                "Argo CD syncs declarative Kubernetes manifests to target clusters with clear environment parity.",
            },
          ],
        },
        technologies: [
          "Backstage",
          "AWS",
          "Terraform",
          "Kubernetes",
          "GitHub Actions",
          "Argo CD",
        ],
        challenges: [
          "Balancing golden-path standardization in Backstage templates with enough flexibility for different service requirements.",
          "Coordinating Terraform infrastructure provisioning cleanly with downstream Kubernetes manifest delivery.",
          "Keeping GitOps repository structure maintainable as environments and services scale.",
        ],
        implementationDetails: [
          "Backstage scaffolder templates wired to generate service repositories, CI workflows, and deployment manifests.",
          "Reusable Terraform configurations for provisioning underlying AWS resources.",
          "GitHub Actions pipelines integrated with Argo CD application definitions for declarative Kubernetes rollouts.",
        ],
        githubUrl: "https://github.com/arasan/internal-developer-platform",
        demoUrl: "",
        screenshots: [
          {
            title: "Self-Service Template Catalog",
            caption: "Backstage onboarding flow for scaffolding standardized microservices and infrastructure.",
            placeholderTag: "PORTAL // BACKSTAGE_CATALOG",
          },
          {
            title: "GitOps Sync & Cluster Topology",
            caption: "Argo CD continuous delivery workflow syncing manifests to Kubernetes.",
            placeholderTag: "GITOPS // ARGOCD_SYNC",
          },
        ],
      },
    ] as ProjectItem[],
  },

  experience: {
    eyebrow: "04 // THE JOURNEY",
    heading: "Professional Experience.",
    items: [
      {
        id: "accenture",
        role: "DevOps & SRE Engineering",
        organization: "Accenture",
        period: "Current",
        location: "India",
        type: "Full-time",
        summary:
          "Working across development, DevOps, and Site Reliability Engineering practices to support reliable cloud operations and delivery workflows.",
        highlights: [
          "Supporting DevOps and SRE operations across cloud-hosted applications and environments.",
          "Working with cloud infrastructure provisioning, configuration, and environment management.",
          "Implementing and maintaining monitoring and observability workflows to surface system health.",
          "Automating repetitive operational tasks and troubleshooting infrastructure or deployment issues.",
          "Contributing to CI/CD pipelines and ongoing operational improvements for engineering teams.",
        ],
      },
      {
        id: "btech",
        role: "Bachelor of Technology (BTech)",
        organization: "Engineering Graduate",
        period: "Foundation",
        location: "India",
        type: "Education",
        summary:
          "Completed undergraduate engineering studies, building core fundamentals in software development, networking, operating systems, and cloud computing.",
        highlights: [
          "Focused on software engineering, distributed systems concepts, and Linux fundamentals.",
          "Built hands-on projects bridging application code with automated deployment practices.",
        ],
      },
    ] as ExperienceItem[],
  },

  certifications: {
    eyebrow: "05 // CREDENTIALS & RECOGNITION",
    heading: "Certifications & Achievements.",
    subheading:
      "Continuous learning across cloud architecture, agentic AI, and developer tooling. Credential links and certificates can be attached directly in the configuration.",
    items: [
      {
        id: "aws-cert",
        title: "AWS Cloud & Infrastructure Learning",
        issuer: "Amazon Web Services",
        category: "Cloud Certification",
        status: "Verified Track",
        description:
          "Focused study and hands-on practice across core AWS services including EC2, S3, IAM, VPC, EKS, ECS, and RDS.",
        credentialUrl: "",
        imageUrl: "",
        accentColor: "orange",
      },
      {
        id: "github-agentic-ai",
        title: "GitHub & Agentic AI Engineering",
        issuer: "GitHub / AI Learning",
        category: "Automation & AI",
        status: "Completed",
        description:
          "Practical exploration of GitHub Actions automation, AI-assisted engineering workflows, and agentic AI patterns.",
        credentialUrl: "",
        imageUrl: "",
        accentColor: "pink",
      },
      {
        id: "microsoft-ai-fest",
        title: "Microsoft AI Fest",
        issuer: "Microsoft",
        category: "Event & Recognition",
        status: "Participant / Achievement",
        description:
          "Participated in Microsoft AI Fest, exploring applied AI architectures, LLM workflows, and modern cloud AI tooling.",
        credentialUrl: "",
        imageUrl: "",
        accentColor: "cyan",
      },
      {
        id: "pro-recognition",
        title: "Professional Recognition & Operational Excellence",
        issuer: "Accenture / Engineering",
        category: "Recognition",
        status: "Ongoing",
        description:
          "Recognized for reliability-focused troubleshooting, automation mindset, and steady contributions to DevOps and SRE operations.",
        credentialUrl: "",
        imageUrl: "",
        accentColor: "yellow",
      },
    ] as CertificationItem[],
  },

  contact: {
    eyebrow: "06 // LET'S CONNECT",
    heading: "HAVE A PROJECT IN MIND? LET'S BUILD SOMETHING.",
    description:
      "Whether it's cloud architecture, Kubernetes automation, platform engineering, or agentic AI workflows—my inbox is open.",
  },
};
