export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: "Career Guide" | "Interview Prep" | "Tech Skills" | "Resume & LinkedIn";
  date: string;
  readTime: string;
  featured?: boolean;
  coverImage: string;
  inlineImage1: string;
  inlineImage2: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  tags: string[];
  keyTakeaways: string[];
  contentSections: {
    heading: string;
    subheading?: string;
    paragraphs: string[];
    checklist?: string[];
    quote?: string;
  }[];
}

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    id: "1",
    slug: "crack-first-it-job-2026",
    title: "The Step-by-Step Guide to Landing Your First High-Paying IT Job in 2026",
    subtitle: "A proven, zero-fluff blueprint for college graduates and career changers breaking into software engineering and data analytics.",
    excerpt: "Learn how non-IT candidates and freshers are bypassing crowded job portals, mastering high-demand skills in 8-12 weeks, and securing direct corporate interview rounds.",
    category: "Career Guide",
    date: "Aug 12, 2026",
    readTime: "6 min read",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Vikram Malhotra",
      role: "Head of Technical Training @ Hire Nex",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      bio: "12+ years in tech leadership. Ex-Tech Mahindra Lead who has guided over 500+ students into top IT MNCs.",
    },
    tags: ["Freshers", "Career Roadmap", "IT Placement", "Tech Skills 2026"],
    keyTakeaways: [
      "Why traditional job portals fail freshers (and how direct referral pipelines work).",
      "The exact 3-track skill roadmap that corporate recruiters look for in entry-level candidates.",
      "How to build 2 GitHub capstones that guarantee technical interview clearance.",
      "The ATS keyword strategy that converts 40% of recruiter profile reviews into phone calls.",
    ],
    contentSections: [
      {
        heading: "1. The Reality of the 2026 IT Hiring Landscape",
        subheading: "Why sending 100 applications on generic job boards no longer works",
        paragraphs: [
          "In 2026, over 70% of junior tech applications on mass job portals are filtered out before an actual recruiter ever sees them. AI screening filters and ATS bots score resumes solely based on project keywords, concrete tool exposure, and verifiable code repositories.",
          "Companies no longer ask for generic theoretical degree definitions. They want candidates who can clone a repo, write clean modular code, query relational databases, and collaborate using Agile sprints from Day 1.",
        ],
        quote: "Recruiters do not hire degrees — they hire candidates who can solve real ticket backlogs with zero hand-holding.",
      },
      {
        heading: "2. The 3 Non-Negotiable Pillars of Job Readiness",
        subheading: "What you actually need to master in 60-90 days",
        paragraphs: [
          "Whether you choose Data Analytics, Full Stack Java/Python development, or Business Analysis, your learning journey must focus on three core pillars rather than endless video tutorials.",
        ],
        checklist: [
          "Core Foundations: Master clean syntax, data structures, and database querying (SQL).",
          "Production Capstones: Deploy live applications with clean Git commits and environment configs.",
          "Communication & Agile: Learn to explain technical trade-offs using STAR format during mock drills.",
        ],
      },
      {
        heading: "3. The Direct Referral Advantage",
        subheading: "How Hire Nex fast-tracks your profile to hiring managers",
        paragraphs: [
          "Instead of waiting months in cold application queues, our candidates benefit from pre-established corporate hiring partnerships. Once your capstones and mock drills are verified, your portfolio is forwarded directly to decision-makers, eliminating recruiter gatekeeping.",
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "in-demand-it-skills-2026",
    title: "Top 6 High-Demand IT Skills in 2026 That Require Zero Prior Coding Experience",
    subtitle: "Explore high-paying tech specializations where logical thinking, communication, and basic data literacy matter more than complex math.",
    excerpt: "You don't need a 4-year Computer Science degree to land a 6-10 LPA tech job. Here are the top 6 skill tracks with massive hiring shortages in 2026.",
    category: "Tech Skills",
    date: "Aug 08, 2026",
    readTime: "5 min read",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Ananya Deshmukh",
      role: "Lead Data Science Mentor @ Hire Nex",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
      bio: "9+ years in data engineering and corporate analytics. Passionate about demystifying data for non-engineers.",
    },
    tags: ["Data Analyst", "Business Analyst", "Tech Skills", "High Salary"],
    keyTakeaways: [
      "Why Data Analytics (SQL + Power BI) is the #1 gateway for non-IT graduates.",
      "How Business Analysts act as the communication bridge between clients and engineering teams.",
      "The rise of low-code automation and Cloud QA testing roles.",
      "Salary comparisons and typical career trajectories over 3-5 years.",
    ],
    contentSections: [
      {
        heading: "1. Data Analytics & Business Intelligence",
        subheading: "Transforming raw business figures into interactive executive dashboards",
        paragraphs: [
          "Data analysts are needed across every industry — retail, healthcare, fintech, and e-commerce. If you know how to write clean SQL queries to pull data and use Power BI or Tableau to build visual dashboards, you are immediately employable.",
          "The best part? You do not need complex algorithms or calculus. Basic high-school math, logical thinking, and curiosity are more than enough to start.",
        ],
      },
      {
        heading: "2. Business Analysis & Agile Scrum",
        subheading: "The perfect career track for strong communicators",
        paragraphs: [
          "Business Analysts (BAs) work directly with business stakeholders to understand their software requirements, create User Stories in JIRA, and write Business Requirement Documents (BRDs).",
          "If you enjoy talking to people, solving business puzzles, and managing project workflows, this track offers rapid growth without writing a single line of backend code.",
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "how-to-fix-resume-mistakes",
    title: "7 Deadly Resume Mistakes Costing You IT Interview Calls (And How to Fix Them)",
    subtitle: "Why 9 out of 10 resumes get rejected by Applicant Tracking Systems (ATS) in under 3 seconds, and how to rewrite yours for maximum impact.",
    excerpt: "Discover the exact resume formatting, keyword density, and bullet point metrics that get your profile shortlisted by corporate HR managers.",
    category: "Resume & LinkedIn",
    date: "Aug 04, 2026",
    readTime: "7 min read",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Rajesh Kumar",
      role: "Placement & HR Operations Lead",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      bio: "11+ years reviewing technical resumes and managing recruitment drives across top Indian IT firms.",
    },
    tags: ["ATS Resume", "Job Search", "HR Secrets", "Interview Calls"],
    keyTakeaways: [
      "Avoid two-column visual templates that break ATS parsers.",
      "The 'Google X-Y-Z' formula for writing bullet points that prove business value.",
      "How to position academic or non-IT experience as transferable software skills.",
      "The optimal 1-page layout that hiring managers prefer.",
    ],
    contentSections: [
      {
        heading: "1. The Graphic Designer Template Trap",
        subheading: "Why flashy Canva resumes fail automated screening",
        paragraphs: [
          "Most ATS parsers (Workday, Greenhouse, Taleo) cannot read text inside multi-column tables, graphics, progress bars, or icons. A clean, single-column, Markdown-friendly format consistently scores 95%+ on ATS parsers.",
        ],
      },
      {
        heading: "2. The 'X-Y-Z' Formula for High-Impact Bullet Points",
        subheading: "Transforming weak duty descriptions into verified achievements",
        paragraphs: [
          "Never write 'Responsible for building reports'. Instead write: 'Developed 8 automated Power BI reports (X) using SQL pipelines (Y), reducing weekly executive reporting time by 15 hours (Z).'",
        ],
        checklist: [
          "State the exact action and tools used.",
          "Highlight the tangible business metric or time saved.",
          "Link to live GitHub repos or deployed demo URLs.",
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "master-technical-interviews",
    title: "Mastering the Technical & HR Interview: The Senior Engineer's Playbook",
    subtitle: "How to tackle tricky coding challenges, system design basics, and behavioral questions without getting nervous.",
    excerpt: "A comprehensive breakdown of how senior tech interviewers evaluate junior candidates during 45-minute live technical rounds.",
    category: "Interview Prep",
    date: "Jul 28, 2026",
    readTime: "8 min read",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Neha Sundaram",
      role: "Agile & Product Coach",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&auto=format&fit=crop&q=80",
      bio: "8+ years in Fortune 500 tech consulting. Experienced panel interviewer for technical and behavioral assessments.",
    },
    tags: ["Interview Preparation", "Mock Interviews", "Coding Practice", "HR Round"],
    keyTakeaways: [
      "The 'Think Out Loud' strategy that scores points even if your solution isn't 100% optimal.",
      "How to answer 'Tell me about yourself' with a 90-second elevator pitch tailored to the job role.",
      "Handling unexpected questions and edge cases gracefully.",
      "Questions YOU must ask the interviewer at the end of the round.",
    ],
    contentSections: [
      {
        heading: "1. The #1 Mistake Candidates Make in Live Coding Rounds",
        subheading: "Silence is the enemy of technical interviews",
        paragraphs: [
          "Interviewers do not expect junior engineers to know every syntax by heart. They want to see how you break down ambiguity, ask clarifying questions, and test your own code before submitting.",
          "Always explain your thought process out loud: discuss the brute-force approach first, explain its time complexity, and then optimize.",
        ],
      },
      {
        heading: "2. The STAR Framework for Behavioral Questions",
        subheading: "Situation, Task, Action, Result",
        paragraphs: [
          "When asked about conflicts, deadlines, or learning new tools on short notice, structure your answer with clear context and measurable outcomes.",
        ],
      },
    ],
  },
  {
    id: "5",
    slug: "non-it-to-tech-transition",
    title: "How to Transition from a Non-IT Background to a Tech Job in 90 Days",
    subtitle: "Real stories and actionable steps from mechanical, commerce, and civil graduates who switched to software engineering.",
    excerpt: "Step-by-step roadmap for professionals from non-technical fields to successfully switch careers and double their salary in 3 months.",
    category: "Career Guide",
    date: "Jul 20, 2026",
    readTime: "6 min read",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Vikram Malhotra",
      role: "Head of Technical Training @ Hire Nex",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      bio: "12+ years in tech leadership. Ex-Tech Mahindra Lead who has guided over 500+ students into top IT MNCs.",
    },
    tags: ["Career Switch", "Non-IT", "Fast Track", "Salary Growth"],
    keyTakeaways: [
      "Why your non-IT background is an asset, not a liability (domain expertise).",
      "Selecting the highest-ROI entry point (QA Automation vs Data Analyst vs Python).",
      "Creating a transition narrative that excites recruiters.",
      "How our weekend cohort mentors guide working professionals without disrupting their current job.",
    ],
    contentSections: [
      {
        heading: "1. Overcoming the Imposter Syndrome",
        subheading: "You are not starting from scratch — you are building on top",
        paragraphs: [
          "A mechanical or commerce graduate brings domain knowledge, analytical discipline, and business maturity that fresh college graduates often lack. By layering modern software tools on top of your existing strengths, you become a uniquely valuable candidate.",
        ],
      },
    ],
  },
  {
    id: "6",
    slug: "linkedin-job-hunting-secrets",
    title: "LinkedIn Inbound Magnet: How to Get 5+ Recruiter InMails Every Week",
    subtitle: "Optimize your LinkedIn headline, featured media, and creator activity to turn your profile into a 24/7 recruiter pipeline.",
    excerpt: "Stop blindly clicking 'Easy Apply'. Learn how to optimize your profile so tech recruiters find you when searching for talent.",
    category: "Resume & LinkedIn",
    date: "Jul 15, 2026",
    readTime: "5 min read",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&auto=format&fit=crop&q=80",
    inlineImage1: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&auto=format&fit=crop&q=80",
    inlineImage2: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&auto=format&fit=crop&q=80",
    author: {
      name: "Rajesh Kumar",
      role: "Placement & HR Operations Lead",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      bio: "11+ years reviewing technical resumes and managing recruitment drives across top Indian IT firms.",
    },
    tags: ["LinkedIn", "Personal Branding", "Job Hunting", "Recruiter Tips"],
    keyTakeaways: [
      "Headline optimization with exact recruiter search keywords.",
      "The 'Featured Section' formula that showcases project demos instantly.",
      "How to network with engineering managers without sounding needy.",
      "Direct DM scripts that get 60%+ response rates from tech founders.",
    ],
    contentSections: [
      {
        heading: "1. The Anatomy of a High-Conversion LinkedIn Headline",
        subheading: "Replace 'Aspiring Developer' with verified tool competencies",
        paragraphs: [
          "Recruiters use LinkedIn Recruiter search filters. If your headline says 'Student seeking opportunities', you will never appear in their search results. Instead, write: 'Java & React Developer | Spring Boot • Microservices • AWS | Building Scalable Web Apps'.",
        ],
      },
    ],
  },
];
