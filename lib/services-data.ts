export interface FeatureShowcase {
  title: string;
  description: string;
  image: string;
  tag: string;
  benefits: string[];
}

export interface TargetPersona {
  title: string;
  desc: string;
  icon: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  icon: string;
  heroImage: string;
  secondaryImage: string;
  heroDescription: string;
  whyItMatters: {
    title: string;
    description: string;
    highlights: string[];
  };
  metrics: { label: string; value: string }[];
  process: {
    step: string;
    title: string;
    desc: string;
  }[];
  deliverables: {
    title: string;
    desc: string;
    icon: string;
  }[];
  targetAudience: TargetPersona[];
  featureShowcases: FeatureShowcase[];
  comparison: {
    without: string[];
    with: string[];
  };
  testimonial: {
    quote: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    rating: number;
    salaryHike?: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const DETAILED_SERVICES: Record<string, ServiceDetail> = {
  "online-training": {
    slug: "online-training",
    title: "Online IT Training Courses",
    badge: "Live Interactive Batches",
    tagline: "Learn in-demand IT skills from friendly senior working software engineers.",
    icon: "GraduationCap",
    heroImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Join interactive live classes designed specifically for beginners and career switchers. Learn practical tools, build real software projects with mentor support, and gain the exact skills companies hire for.",
    whyItMatters: {
      title: "Why Learn With Hire Nex IT Solutions?",
      description:
        "College degrees and self-study videos often focus only on theory without practical application. Our instructors are active IT engineers who guide you through real tools, live coding, and industry standards so you become 100% job-ready.",
      highlights: [
        "Live interactive evening & weekend batches with screen sharing",
        "Build 4+ real capstone projects you can showcase on your resume",
        "Lifetime access to all HD class recordings & study materials",
        "1-on-1 dedicated doubt clearing and weekly mentoring calls",
      ],
    },
    metrics: [
      { label: "Course Completion Rate", value: "96%" },
      { label: "Real Projects Built", value: "4+ per course" },
      { label: "Average Placement Time", value: "3-5 Weeks" },
      { label: "Student Satisfaction", value: "4.9 / 5" },
    ],
    featureShowcases: [
      {
        title: "Live Interactive Video Classrooms",
        description: "Engage in real-time discussions with instructors, ask questions freely, and code along in structured, bite-sized lessons.",
        image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&auto=format&fit=crop&q=80",
        tag: "Live Classes",
        benefits: ["Small batch size (max 15 students)", "Real-time screen sharing & feedback", "Recorded sessions uploaded within 2 hours"],
      },
      {
        title: "Hands-on Real World Projects",
        description: "Apply your knowledge to production-grade applications, data pipelines, and analytics dashboards that prove your capabilities to hiring managers.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
        tag: "Practical Labs",
        benefits: ["Portfolio-ready GitHub repositories", "Real company case studies & datasets", "Code reviews from senior engineers"],
      },
      {
        title: "Dedicated 1-on-1 Mentor Support",
        description: "Never get stuck alone. Connect directly with senior mentors for doubt clearing, homework assistance, and personalized guidance.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80",
        tag: "Mentorship",
        benefits: ["Daily WhatsApp doubt resolution", "Weekend 1-on-1 catchup sessions", "Career trajectory advice"],
      },
    ],
    comparison: {
      without: [
        "Confusing recorded videos with zero live instructor feedback",
        "Outdated curriculum missing in-demand industry tools",
        "No real projects to prove skills on your resume",
        "Left on your own when stuck with code bugs and errors",
      ],
      with: [
        "Live interactive sessions led by active software engineers",
        "Updated 2026 curriculum tailored to current company hiring needs",
        "4+ production-ready portfolio projects built step-by-step",
        "Continuous 1-on-1 mentor guidance until you are placed",
      ],
    },
    process: [
      {
        step: "01",
        title: "Free Counseling & Course Selection",
        desc: "Speak with a friendly advisor to identify the best track matching your background and career goals.",
      },
      {
        step: "02",
        title: "Live Hands-On Classes",
        desc: "Attend interactive video sessions, ask questions live, and build hands-on skills with daily exercises.",
      },
      {
        step: "03",
        title: "Build Portfolio Projects",
        desc: "Create comprehensive projects that demonstrate your ability to solve real business challenges.",
      },
      {
        step: "04",
        title: "Interview Prep & Direct Placement",
        desc: "Polish your resume, practice mock interviews, and get referred to our 200+ partner hiring companies.",
      },
    ],
    deliverables: [
      {
        title: "Live Instructor-Led Training",
        desc: "Engaging video classes covering fundamental to advanced concepts step-by-step.",
        icon: "GraduationCap",
      },
      {
        title: "Comprehensive Project Portfolio",
        desc: "Complete, deployable projects ready to present in high-stakes job interviews.",
        icon: "Terminal",
      },
      {
        title: "Verified Course Certificate",
        desc: "Industry-recognized credential to highlight on your resume and LinkedIn profile.",
        icon: "ShieldCheck",
      },
      {
        title: "Lifetime Portal & Recording Access",
        desc: "Review past sessions, code repositories, and cheat sheets whenever you need.",
        icon: "BookOpen",
      },
    ],
    targetAudience: [
      {
        title: "College Students & Freshers",
        desc: "Looking for their first breakthrough job in IT with high-paying starting salaries.",
        icon: "GraduationCap",
      },
      {
        title: "Non-IT Career Switchers",
        desc: "Graduates from Mechanical, Civil, Commerce, or Arts backgrounds transitioning smoothly to software.",
        icon: "Compass",
      },
      {
        title: "Working IT Professionals",
        desc: "Upgrading skills to transition into high-growth roles and secure better compensation packages.",
        icon: "TrendingUp",
      },
    ],
    testimonial: {
      quote:
        "Coming from a non-CS background, I was scared of coding. The instructors at Hire Nex explained everything from scratch with so much patience. Within 4 weeks of completing the training, I got placed at Cognizant!",
      name: "Rahul Sharma",
      role: "Junior Data Analyst",
      company: "Cognizant",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "6.5 LPA Starting Package",
    },
    faqs: [
      {
        question: "Do I need any prior programming or math experience?",
        answer:
          "Not at all. Every course begins with foundational concepts explained in clear, simple language. Our mentors guide you step-by-step.",
      },
      {
        question: "What happens if I miss a live lecture?",
        answer:
          "All live sessions are recorded in HD and uploaded to your student dashboard within 2 hours with lifetime access, complete with notes and code repositories.",
      },
      {
        question: "Do you guarantee placement assistance?",
        answer:
          "Yes! We provide complete end-to-end placement support including resume crafting, mock interviews, and direct profile forwarding to our 200+ partner hiring firms.",
      },
    ],
  },

  "resume-building": {
    slug: "resume-building",
    title: "Professional Resume Making",
    badge: "ATS Scanner Optimized",
    tagline: "Get a high-impact, ATS-compliant resume that gets shortlisted for interview calls.",
    icon: "FileText",
    heroImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Over 75% of resumes are automatically rejected by Applicant Tracking Systems (ATS) before human recruiters ever see them. We craft clean, keyword-optimized resumes that pass automated filters and showcase your value.",
    whyItMatters: {
      title: "Why A Professional Resume Multiplies Your Callbacks",
      description:
        "Corporate recruiters spend an average of 6 seconds skimming a resume. If key skills, quantifiable achievements, and relevant tools aren't instantly obvious, your profile gets skipped. We format and write your resume to capture immediate attention.",
      highlights: [
        "100% ATS compliant format (Passes all automated HR scanning software)",
        "Impactful action-oriented bullet points highlighting quantifiable results",
        "Targeted industry keywords tailored to your specific desired job roles",
        "Includes editable Word (.docx) and high-resolution PDF formats with 30 days of free edits",
      ],
    },
    metrics: [
      { label: "ATS Scanner Pass Rate", value: "99%" },
      { label: "Interview Call Increase", value: "3.5x" },
      { label: "Fast Delivery", value: "48 Hours" },
      { label: "Satisfied Candidates", value: "1,200+" },
    ],
    featureShowcases: [
      {
        title: "ATS Algorithm & Scanner Optimization",
        description: "Engineered specifically to score 90%+ on Workday, Taleo, Greenhouse, and Lever recruiting engines.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
        tag: "ATS Technology",
        benefits: ["Parsed without formatting glitches", "Exact keyword matching for your tech stack", "Clean hierarchy readable by both bots and humans"],
      },
      {
        title: "Impact-Driven Project Highlighting",
        description: "Transform generic task lists into compelling achievement statements demonstrating business impact.",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80",
        tag: "Content Strategy",
        benefits: ["Action verbs & metric-driven achievements", "Modern visual typography and layout", "Highlights GitHub, portfolio, and live links"],
      },
      {
        title: "Matching Cover Letter & Application Kit",
        description: "Receive a matching professional cover letter template and LinkedIn headline pack for a cohesive application.",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
        tag: "Complete Kit",
        benefits: ["Role-tailored cover letter template", "Key skills cheat sheet for job portals", "Customizable for multiple applications"],
      },
    ],
    comparison: {
      without: [
        "Generic online templates rejected by automated ATS scanners",
        "Vague descriptions with zero quantifiable accomplishments",
        "Missing critical search keywords required by HR software",
        "Applying to dozens of jobs without receiving a single callback",
      ],
      with: [
        "Scientifically formatted ATS-compliant structure (99% pass rate)",
        "Compelling, metric-backed project bullet points",
        "Role-targeted keywords that rank you at the top of recruiter searches",
        "Consistent interview calls within 1-2 weeks of applying",
      ],
    },
    process: [
      {
        step: "01",
        title: "Share Your Background",
        desc: "Provide your existing resume or fill out our quick questionnaire with your education, skills, and projects.",
      },
      {
        step: "02",
        title: "Keyword & Role Mapping",
        desc: "Our recruitment specialists analyze current job descriptions to select the exact keywords and skills required.",
      },
      {
        step: "03",
        title: "Professional Drafting",
        desc: "We write clean, concise, and impactful bullet points highlighting your unique technical strengths.",
      },
      {
        step: "04",
        title: "ATS Testing & Final Delivery",
        desc: "We test your resume through automated scanning tools and deliver editable Word and PDF files in 48 hours.",
      },
    ],
    deliverables: [
      {
        title: "Master ATS-Ready Resume",
        desc: "Supplied in fully editable Microsoft Word (.docx) and print-ready PDF versions.",
        icon: "FileText",
      },
      {
        title: "Tailored Cover Letter Template",
        desc: "A matching professional cover letter designed to impress hiring managers.",
        icon: "FileCheck",
      },
      {
        title: "Target Keywords Cheat Sheet",
        desc: "A quick reference list of top search keywords to include when submitting online applications.",
        icon: "Zap",
      },
      {
        title: "30-Day Free Revision Guarantee",
        desc: "Need to update a new project or certification? We provide free revisions for a full month.",
        icon: "ShieldCheck",
      },
    ],
    targetAudience: [
      {
        title: "Job Seekers Getting No Callbacks",
        desc: "Candidates applying extensively on portals but failing to get past automated screening filters.",
        icon: "FileText",
      },
      {
        title: "College Graduates & Freshers",
        desc: "Need to showcase academic projects and internships in a polished, professional corporate format.",
        icon: "GraduationCap",
      },
      {
        title: "Professionals Changing Domains",
        desc: "Transitioning into tech and needing their previous experience translated into relevant IT terminology.",
        icon: "Briefcase",
      },
    ],
    testimonial: {
      quote:
        "I was applying on LinkedIn for 2 months with zero responses. After Hire Nex rebuilt my resume with the right keywords, I received 4 interview calls in just 10 days! Absolutely worth it.",
      name: "Pooja Verma",
      role: "Business Analyst",
      company: "Deloitte",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "8.2 LPA Placement",
    },
    faqs: [
      {
        question: "How quickly will I receive my updated resume?",
        answer:
          "Our standard turnaround time is 48 to 72 hours from the moment you submit your initial details.",
      },
      {
        question: "Can I request changes if I'm not satisfied with the draft?",
        answer:
          "Yes! We offer unlimited revision rounds within 30 days until you are completely thrilled with your new resume.",
      },
      {
        question: "Will I receive editable files?",
        answer:
          "Yes, you receive both fully editable Microsoft Word (.docx) and high-resolution PDF files so you can make future tweaks whenever you like.",
      },
    ],
  },

  "interview-support": {
    slug: "interview-support",
    title: "1-on-1 Mock Interview Practice",
    badge: "Senior Mentor Coaching",
    tagline: "Practice real technical and HR interview rounds with active senior IT professionals.",
    icon: "UserCheck",
    heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Overcome interview anxiety with private 1-on-1 video mock sessions. Senior engineers and hiring managers simulate real interview rounds, evaluate your answers, and provide actionable feedback so you speak with total confidence.",
    whyItMatters: {
      title: "Why Mock Practice Guarantees Higher Offer Rates",
      description:
        "Knowing how to code or analyze data is only half the battle. Communicating your thought process clearly, answering tricky behavioral questions, and staying calm under pressure are what win job offers. Practice in a safe environment first.",
      highlights: [
        "1-on-1 private video calls mirroring real MNC interview rounds",
        "Detailed scorecard covering technical accuracy, communication, and body language",
        "Company-specific interview prep (TCS, Infosys, Deloitte, Accenture, Amazon, etc.)",
        "Salary negotiation tips to help you secure the highest possible package",
      ],
    },
    metrics: [
      { label: "Interview Success Rate", value: "92%" },
      { label: "Mock Sessions Completed", value: "1,500+" },
      { label: "Confidence Improvement", value: "100%" },
      { label: "Average Offer Timeline", value: "3 Weeks" },
    ],
    featureShowcases: [
      {
        title: "Realistic 1-on-1 Mock Video Calls",
        description: "Experience 45-60 minute private video sessions covering role-specific live coding, system design, and behavioral questions.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
        tag: "Live Simulation",
        benefits: ["Real-time video call mirroring corporate rounds", "Targeted questions tailored to your specific job description", "Immediate constructive feedback on answer structure"],
      },
      {
        title: "Detailed Performance Scorecard",
        description: "Receive a written breakdown evaluating technical depth, problem-solving structure, and communication clarity.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
        tag: "In-depth Analysis",
        benefits: ["Identifies knowledge gaps before real interviews", "Provides refined model answers for tricky questions", "Scored against real industry hiring criteria"],
      },
      {
        title: "Salary Negotiation & HR Prep",
        description: "Master behavioral HR questions ('Tell me about yourself', 'Why should we hire you?') and learn how to negotiate a competitive salary.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80",
        tag: "Offer Maximization",
        benefits: ["Proven scripts for salary expectation questions", "Techniques to handle multiple competing offers", "Guidance on background check requirements"],
      },
    ],
    comparison: {
      without: [
        "Walking into high-stakes interviews nervous and unprepared",
        "Fumbling on standard behavioral and scenario-based questions",
        "Unable to articulate technical project experience clearly",
        "Accepting the lowest salary bracket due to lack of negotiation skills",
      ],
      with: [
        "Practicing realistic rounds with working senior tech leads",
        "Confident, structured answers using proven response frameworks",
        "Polished project explanations that impress technical panelists",
        "Expert negotiation guidance to secure 20-40% higher salary offers",
      ],
    },
    process: [
      {
        step: "01",
        title: "Share Interview & Role Details",
        desc: "Tell us the target company, job description, and specific round (technical, managerial, or HR) you need help with.",
      },
      {
        step: "02",
        title: "1-on-1 Live Mock Session",
        desc: "Join a 45-60 minute private video call with a senior IT mentor who simulates real interview conditions.",
      },
      {
        step: "03",
        title: "Actionable Feedback & Notes",
        desc: "Your mentor reviews your performance, points out exact areas for improvement, and shares model answers.",
      },
      {
        step: "04",
        title: "Ace Your Real Interview",
        desc: "Walk into your actual company interview relaxed, fully prepared, and confident in your responses.",
      },
    ],
    deliverables: [
      {
        title: "Private 1-on-1 Video Mock Session",
        desc: "Comprehensive rehearsal simulating actual company technical and behavioral interviews.",
        icon: "UserCheck",
      },
      {
        title: "Written Evaluation Scorecard",
        desc: "Detailed rubric highlighting strengths, answer enhancements, and key focus areas.",
        icon: "ClipboardList",
      },
      {
        title: "Curated Question Bank",
        desc: "Top repeated questions for your target role complete with recommended answer templates.",
        icon: "BookOpen",
      },
      {
        title: "Salary Negotiation Cheat Sheet",
        desc: "Tactical guidelines on how to discuss compensation and maximize your offer package.",
        icon: "TrendingUp",
      },
    ],
    targetAudience: [
      {
        title: "First-Time Interviewees",
        desc: "Freshers and students seeking to overcome nervousness before their very first company interviews.",
        icon: "GraduationCap",
      },
      {
        title: "Experienced IT Candidates",
        desc: "Preparing for tier-1 MNCs, high-growth startups, or senior role transitions.",
        icon: "Briefcase",
      },
      {
        title: "Candidates Facing Rejections",
        desc: "Getting called for interviews but struggling to clear final rounds or manager discussions.",
        icon: "UserCheck",
      },
    ],
    testimonial: {
      quote:
        "The mock interview with my mentor changed everything. He pointed out small mistakes in how I explained my SQL and Python projects that were costing me offers. In my next interview with Infosys, I was calm and cleared all 3 rounds easily!",
      name: "Amit Kulkarni",
      role: "Software Engineer",
      company: "Infosys",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "7.0 LPA Offer",
    },
    faqs: [
      {
        question: "Who conducts the mock interview sessions?",
        answer:
          "All mock sessions are taken by active senior engineers, tech leads, and hiring managers from reputed IT companies with 7+ years of industry experience.",
      },
      {
        question: "Can I prepare for a specific company like TCS, Amazon, or Accenture?",
        answer:
          "Yes! We tailor the interview questions, difficulty level, and discussion style directly to the company you are preparing for.",
      },
      {
        question: "Will I get a recording of the mock call?",
        answer:
          "Yes, a private recording of your mock session is provided so you can review your tone, body language, and answers at your own pace.",
      },
    ],
  },

  "coding-test-support": {
    slug: "coding-test-support",
    title: "Coding & Technical Test Preparation",
    badge: "Problem Solving Mastery",
    tagline: "Master coding assessments and online technical tests on HackerRank, LeetCode, and CodeSignal.",
    icon: "Terminal",
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Struggling with timed online coding challenges and aptitude tests? Learn the top algorithmic patterns, time-saving tricks, and structured problem-solving methods to pass online technical rounds without panic.",
    whyItMatters: {
      title: "Clear Online Coding Rounds on the First Attempt",
      description:
        "Over 80% of applicants are eliminated in automated coding assessments before speaking with an engineer. Rote memorization fails when problems have slight twists. We teach core problem patterns so you can solve unseen questions within strict time limits.",
      highlights: [
        "Learn 14 core coding patterns that solve 90% of assessment problems",
        "Step-by-step logic building in Python, Java, C++, or JavaScript",
        "Timed assessment simulations with real-time feedback",
        "Tips to avoid edge case failures and time-limit-exceeded (TLE) errors",
      ],
    },
    metrics: [
      { label: "Assessment Pass Rate", value: "94%" },
      { label: "Core Patterns Taught", value: "14 Patterns" },
      { label: "Solved Question Bank", value: "250+ Problems" },
      { label: "Time Efficiency Gain", value: "60% Faster" },
    ],
    featureShowcases: [
      {
        title: "Core Algorithmic Pattern Mastery",
        description: "Master reusable templates for Two Pointers, Sliding Window, Fast & Slow Pointers, DFS/BFS, and Dynamic Programming.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
        tag: "Pattern Framework",
        benefits: ["Recognize question types in 60 seconds", "Standardized templates in Python, Java & C++", "Eliminates memorizing hundreds of random solutions"],
      },
      {
        title: "Timed Platform Assessment Practice",
        description: "Practice under realistic timed conditions that mimic HackerRank, Mettl, and CodeSignal interfaces.",
        image: "https://images.unsplash.com/photo-1508873696983-2df5293cb395?w=800&auto=format&fit=crop&q=80",
        tag: "Simulation Labs",
        benefits: ["Handles tricky hidden test cases", "Optimizes Time & Space Complexity (Big-O)", "Builds confidence under ticking timers"],
      },
      {
        title: "1-on-1 Code Debugging & Logic Coaching",
        description: "Get stuck on a problem? Connect with our mentors to break down the exact logic and debug edge cases step-by-step.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
        tag: "Mentor Support",
        benefits: ["Visual dry-run of logic on whiteboards", "Personalized problem lists matching your level", "Assistance across multiple programming languages"],
      },
    ],
    comparison: {
      without: [
        "Memorizing random code snippets and getting stuck on test day",
        "Running out of time during 60-90 minute automated tests",
        "Failing hidden test cases due to unhandled edge conditions",
        "Getting automatically filtered out before interview rounds",
      ],
      with: [
        "Applying proven algorithmic patterns to solve any variation",
        "Writing clean, working solutions in half the allotted time",
        "Proactively identifying edge cases to achieve 100% test pass scores",
        "Consistently advancing to technical interview rounds",
      ],
    },
    process: [
      {
        step: "01",
        title: "Skill Assessment & Diagnostic",
        desc: "Take a short diagnostic quiz to identify your current problem-solving strengths and knowledge gaps.",
      },
      {
        step: "02",
        title: "Learn High-Yield Problem Patterns",
        desc: "Understand reusable algorithmic frameworks with clear visual diagrams and clean code templates.",
      },
      {
        step: "03",
        title: "Timed Platform Rehearsals",
        desc: "Practice with realistic timer constraints on actual company problem sets.",
      },
      {
        step: "04",
        title: "Pass Automated Screening Tests",
        desc: "Write optimized code rapidly and pass automated screening tests with top percentiles.",
      },
    ],
    deliverables: [
      {
        title: "Core Coding Pattern Cheat Sheets",
        desc: "Concise summary notes with code snippets in Python, Java, C++, and JavaScript.",
        icon: "Terminal",
      },
      {
        title: "250+ Curated Question Solutions",
        desc: "Step-by-step explanations of the most frequently asked assessment problems.",
        icon: "BookOpen",
      },
      {
        title: "1-on-1 Mentoring & Code Reviews",
        desc: "Private sessions to review your code quality and debug difficult algorithmic concepts.",
        icon: "Laptop",
      },
      {
        title: "Speed Optimization Strategies",
        desc: "Tactical guidelines for time management and debugging under exam stress.",
        icon: "Zap",
      },
    ],
    targetAudience: [
      {
        title: "College Placement Candidates",
        desc: "Students preparing for on-campus and off-campus technical screening rounds.",
        icon: "GraduationCap",
      },
      {
        title: "Self-Taught Developers",
        desc: "Strong at building apps but needing structured practice for Data Structures & Algorithms.",
        icon: "Terminal",
      },
      {
        title: "Experienced Engineers",
        desc: "Refreshing algorithmic concepts for upcoming tier-1 product company assessments.",
        icon: "Briefcase",
      },
    ],
    testimonial: {
      quote:
        "The pattern-based approach saved me months of aimless practice. Instead of solving hundreds of random problems, I learned the 14 core patterns and cleared the Wipro and TCS coding rounds in the same week!",
      name: "Vikram Nair",
      role: "Java Developer",
      company: "Wipro",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "6.8 LPA Placement",
    },
    faqs: [
      {
        question: "Which programming languages are supported?",
        answer:
          "We provide comprehensive support for Python, Java, C++, and JavaScript. You can choose the language you are most comfortable with.",
      },
      {
        question: "What if I have an urgent coding assessment coming up in 3 days?",
        answer:
          "We offer fast-track intensive sessions covering the top high-yield question patterns specific to the company you are testing for.",
      },
      {
        question: "Do you cover non-coding aptitude and SQL tests?",
        answer:
          "Yes! We cover SQL queries, data interpretation, and technical aptitude questions commonly included in company screening tests.",
      },
    ],
  },

  "job-support": {
    slug: "job-support",
    title: "Daily On-The-Job Support",
    badge: "100% Confidential Mentorship",
    tagline: "Get daily guidance from senior software engineers to complete project tasks smoothly.",
    icon: "Headphones",
    heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Started a new IT role and feeling overwhelmed by complex corporate codebases, sprint deadlines, or unfamiliar tools? Our senior mentors guide you daily via screen share so you deliver office tasks on time and with zero stress.",
    whyItMatters: {
      title: "Perform with Confidence in Your First 90 Days",
      description:
        "Starting a new job or transitioning to a new tech stack can feel intimidating when you encounter legacy code, tight sprint deadlines, and corporate workflows. Having an experienced senior engineer in your corner gives you total peace of mind.",
      highlights: [
        "100% private, secure, and confidential mentorship",
        "Screen-share assistance with debugging, ticket implementation, and architecture",
        "Support across AWS, Java, Python, React, Data Pipelines, Salesforce, and DevOps",
        "Flexible timings before office hours, late evenings, and weekends",
      ],
    },
    metrics: [
      { label: "Job Retention Rate", value: "99%" },
      { label: "Available Mentors", value: "150+" },
      { label: "Quick Response Time", value: "< 30 Mins" },
      { label: "Support Availability", value: "Daily Flexible" },
    ],
    featureShowcases: [
      {
        title: "Sprint Ticket & Task Breakdown",
        description: "Understand complex Jira tickets, clarify requirements, and plan clean architectural implementations.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
        tag: "Task Planning",
        benefits: ["Deconstruct complicated requirements into easy steps", "Avoid common beginner architectural mistakes", "Meet sprint deadlines consistently"],
      },
      {
        title: "Live Screen-Share Debugging",
        description: "Troubleshoot tough production bugs, configure local environments, and write clean, maintainable code.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
        tag: "Live Screen-Share",
        benefits: ["Resolve blocker issues in minutes instead of days", "Learn professional debugging methodologies", "Improve code quality for PR reviews"],
      },
      {
        title: "DevOps & Cloud Environment Setup",
        description: "Hands-on guidance with Git branching, Docker containers, CI/CD pipelines, and cloud deployments.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
        tag: "Tooling & Cloud",
        benefits: ["Safe handling of Git merge conflicts", "Proper Docker containerization and environment configs", "Understanding AWS / Azure cloud services"],
      },
    ],
    comparison: {
      without: [
        "Struggling alone with complex tickets and missing sprint deadlines",
        "Feeling constant anxiety during daily morning standup meetings",
        "Stuck on environment bugs and Git conflicts for hours",
        "Risk of negative performance reviews during probation period",
      ],
      with: [
        "Clear step-by-step guidance from senior engineers who know the tech stack",
        "Delivering completed tasks on time and reporting status confidently",
        "Fast resolution of configuration issues with professional best practices",
        "Smooth probation clearance and positive manager recognition",
      ],
    },
    process: [
      {
        step: "01",
        title: "Share Your Tech Stack & Requirements",
        desc: "Tell us the technology stack, project scope, and specific tasks you need guidance on.",
      },
      {
        step: "02",
        title: "Matched with a Dedicated Senior Mentor",
        desc: "We pair you with an active senior engineer specializing in your exact technologies.",
      },
      {
        step: "03",
        title: "Daily Screen-Share Collaboration",
        desc: "Connect on private calls where your mentor explains solutions, logic, and debugging steps.",
      },
      {
        step: "04",
        title: "Deliver Work Successfully",
        desc: "Complete office tasks smoothly, submit clean pull requests, and build your confidence.",
      },
    ],
    deliverables: [
      {
        title: "Daily Task & Ticket Guidance",
        desc: "1-on-1 screen-share sessions helping you understand requirements and implement solutions.",
        icon: "Headphones",
      },
      {
        title: "Code Review & Refactoring",
        desc: "Ensure your code is clean, well-tested, and adheres to company coding standards.",
        icon: "Terminal",
      },
      {
        title: "Tooling & Environment Setup",
        desc: "Assistance configuring Git, Docker, databases, IDEs, and cloud dependencies.",
        icon: "Laptop",
      },
      {
        title: "Meeting & Standup Coaching",
        desc: "Simple advice on articulating your progress clearly in team meetings and sprint reviews.",
        icon: "ClipboardList",
      },
    ],
    targetAudience: [
      {
        title: "Newly Hired Engineers",
        desc: "Professionals who recently joined a company with a new or unfamiliar technology stack.",
        icon: "Briefcase",
      },
      {
        title: "Freshers in Probation Period",
        desc: "Recent graduates feeling overwhelmed by large corporate codebases and sprint cadences.",
        icon: "GraduationCap",
      },
      {
        title: "Engineers Facing Tight Deadlines",
        desc: "Anyone stuck on critical blockers and needing immediate senior assistance to deliver on time.",
        icon: "Zap",
      },
    ],
    testimonial: {
      quote:
        "Joining Accenture on an unfamiliar Cloud stack made me nervous. My mentor walked me through our project architecture and helped me debug tricky sprint tasks every evening. I cleared my probation with flying colors!",
      name: "Neha Gupta",
      role: "Cloud Associate",
      company: "Accenture",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "9.5 LPA Retained",
    },
    faqs: [
      {
        question: "Is this service confidential and safe?",
        answer:
          "Yes, 100% private and confidential. We never ask for sensitive proprietary company data; mentors focus strictly on explaining logic, concepts, best practices, and debugging methods.",
      },
      {
        question: "What hours are mentors available?",
        answer:
          "We offer flexible slots early in the morning before work hours, late in the evening after your shift, or over the weekend.",
      },
      {
        question: "Can I choose daily or ad-hoc weekly sessions?",
        answer:
          "Yes! We offer flexible monthly plans for continuous daily support as well as hourly packages for specific urgent blockers.",
      },
    ],
  },

  "linkedin-optimization": {
    slug: "linkedin-optimization",
    title: "LinkedIn Profile Setup & Optimization",
    badge: "Inbound Recruiter Reach",
    tagline: "Turn your LinkedIn into a recruiter magnet and receive direct interview inquiries.",
    icon: "Linkedin",
    heroImage: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Over 90% of corporate recruiters actively source candidates on LinkedIn. We revamp your headline, About section, project showcases, and skill tags with high-demand keywords so your profile ranks at the top of recruiter searches.",
    whyItMatters: {
      title: "Let Job Opportunities Come Directly to You",
      description:
        "Instead of spending hours manually applying to crowded job postings, an optimized LinkedIn profile works 24/7 to attract direct recruiter messages. We structure your profile to establish credibility and highlight your expertise.",
      highlights: [
        "Compelling headline & bio written with high-intent search keywords",
        "Strategic skill tagging to rank on LinkedIn Recruiter software",
        "Custom branded banner graphic tailored to your target role",
        "Proven outreach message templates to connect with HR managers and alumni",
      ],
    },
    metrics: [
      { label: "Profile Views Increase", value: "4x Growth" },
      { label: "Recruiter Search Rank", value: "Top 5%" },
      { label: "Direct Inbound Messages", value: "5-8 / week" },
      { label: "Turnaround Time", value: "48 Hours" },
    ],
    featureShowcases: [
      {
        title: "SEO & Keyword Optimization",
        description: "We optimize your profile with the exact keywords corporate talent acquisition teams use on LinkedIn Recruiter.",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&auto=format&fit=crop&q=80",
        tag: "LinkedIn SEO",
        benefits: ["Ranks higher in recruiter searches", "Validates top 50 in-demand skill endorsements", "Clear, keyword-rich experience bullet points"],
      },
      {
        title: "Custom Professional Banner & Visual Branding",
        description: "Stand out immediately with a custom-designed high-resolution header banner that communicates your specialization.",
        image: "https://images.unsplash.com/photo-1542744094-3a31727220c3?w=800&auto=format&fit=crop&q=80",
        tag: "Branding",
        benefits: ["Modern aesthetic tailored to your industry", "Highlights key tools, certifications, and GitHub link", "Optimized for mobile and desktop displays"],
      },
      {
        title: "High-Converting HR Outreach Scripts",
        description: "Receive proven message templates to connect with hiring managers, internal recruiters, and company alumni.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=80",
        tag: "Outreach Kit",
        benefits: ["Polite scripts requesting internal referrals", "Follow-up templates after applying to openings", "Networking strategies to expand your circle"],
      },
    ],
    comparison: {
      without: [
        "Incomplete profile with low visibility on recruiter searches",
        "Generic headlines like 'Aspiring Software Engineer' that get ignored",
        "Zero inbound messages or opportunities from hiring managers",
        "Relying entirely on cold job applications with low response rates",
      ],
      with: [
        "SEO-optimized profile appearing in top search rankings",
        "Authoritative headline and story-driven summary highlighting key skills",
        "Consistent direct InMail messages from corporate recruiters",
        "Expanded professional network with easy access to internal referrals",
      ],
    },
    process: [
      {
        step: "01",
        title: "Profile Audit & Goal Setting",
        desc: "We analyze your existing profile to identify gaps and determine target roles and companies.",
      },
      {
        step: "02",
        title: "Keyword & Content Drafting",
        desc: "We write a compelling headline, engaging About summary, and structured project descriptions.",
      },
      {
        step: "03",
        title: "Custom Banner Graphic Design",
        desc: "Our design team crafts a custom header banner reflecting your domain and tech stack.",
      },
      {
        step: "04",
        title: "Implementation & Networking Launch",
        desc: "Paste the content easily with our 5-minute setup guide and begin connecting using our outreach scripts.",
      },
    ],
    deliverables: [
      {
        title: "Complete Profile Copy Pack",
        desc: "Ready-to-copy Headline, About section, Experience descriptions, and Skills list.",
        icon: "Linkedin",
      },
      {
        title: "Custom High-Res Header Banner",
        desc: "Tailored header graphic designed specifically for your professional domain.",
        icon: "Sparkles",
      },
      {
        title: "HR & Recruiter Message Scripts",
        desc: "Proven outreach templates to message hiring managers and request job interviews.",
        icon: "MessageSquare",
      },
      {
        title: "Networking & Growth Guide",
        desc: "Step-by-step tactics to build industry connections and secure employee referrals.",
        icon: "TrendingUp",
      },
    ],
    targetAudience: [
      {
        title: "Job Seekers Seeking Inbound Calls",
        desc: "Candidates looking for recruiters to discover them directly rather than applying endlessly.",
        icon: "Briefcase",
      },
      {
        title: "Students & Freshers",
        desc: "Wanting to establish a credible, standout digital presence before starting their job hunt.",
        icon: "GraduationCap",
      },
      {
        title: "Mid-Career Switchers",
        desc: "Rebranding their profile to reflect their new tech specialization and achievements.",
        icon: "TrendingUp",
      },
    ],
    testimonial: {
      quote:
        "Within one week of updating my LinkedIn with Hire Nex's copy and custom banner, my profile views jumped by 300%. Two Capgemini recruiters reached out directly, and I landed my current role through an inbound InMail!",
      name: "Karthik R.",
      role: "React Developer",
      company: "Capgemini",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "8.0 LPA Package",
    },
    faqs: [
      {
        question: "Do you require my LinkedIn account login or password?",
        answer:
          "Never. We provide a clean, organized document with clear instructions on where to copy-paste each section in under 5 minutes.",
      },
      {
        question: "How long does it take to see results on LinkedIn?",
        answer:
          "Most candidates notice an immediate surge in search appearances and profile views within 5 to 7 days of applying the optimized keywords.",
      },
      {
        question: "Can this help if I have very little work experience?",
        answer:
          "Yes! We focus heavily on structuring your capstone projects, certifications, technical tool tags, and GitHub repositories to project strong capability.",
      },
    ],
  },

  "career-counseling": {
    slug: "career-counseling",
    title: "1-on-1 Career Guidance & Counseling",
    badge: "Personalized Roadmap",
    tagline: "Talk 1-on-1 with an experienced IT leader to choose the right tech career path.",
    icon: "Compass",
    heroImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Confused between Data Analytics, Full Stack Development, Cloud/DevOps, or QA Automation? Connect 1-on-1 with a senior industry mentor who evaluates your education, strengths, and market demand to build a step-by-step career roadmap.",
    whyItMatters: {
      title: "Save Months of Trial and Error with Honest Advice",
      description:
        "Navigating career decisions alone often leads to wasted time on outdated courses or incompatible fields. Our counseling gives you direct, transparent clarity based on real hiring trends, compensation benchmarks, and your individual strengths.",
      highlights: [
        "45-minute private 1-on-1 video call with a senior IT director/mentor",
        "Personalized 3 to 6-month roadmap detailing exact skills and tools to learn",
        "Transparent salary breakdowns across different job roles and experience brackets",
        "Actionable guidance on overcoming career gaps and non-technical backgrounds",
      ],
    },
    metrics: [
      { label: "Career Clarity Rate", value: "100%" },
      { label: "Students Guided", value: "1,200+" },
      { label: "Positive Guidance Rating", value: "99%" },
      { label: "Roadmap Milestones", value: "100% Defined" },
    ],
    featureShowcases: [
      {
        title: "Comprehensive Background & Strengths Assessment",
        description: "We evaluate your academic history, analytical aptitude, and personal interests to identify your highest-probability career path.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
        tag: "Discovery Call",
        benefits: ["Objective analysis of your current skillset", "Honest assessment of market demand for your profile", "Identification of your unique competitive advantage"],
      },
      {
        title: "Step-by-Step 90-Day Transition Roadmap",
        description: "Receive a written blueprint detailing which tools to learn week-by-week, which projects to build, and when to start applying.",
        image: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?w=800&auto=format&fit=crop&q=80",
        tag: "Action Blueprint",
        benefits: ["Eliminates guesswork and information overload", "Curated learning milestones with realistic timelines", "Specific project portfolio recommendations"],
      },
      {
        title: "Role & Compensation Benchmark Analysis",
        description: "Understand realistic salary packages, career progression ladders, and hiring volume across various domains.",
        image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80",
        tag: "Market Insights",
        benefits: ["Transparent salary data for freshers & switchers", "Comparison of entry barriers across tech domains", "Guidance on industry certifications that actually matter"],
      },
    ],
    comparison: {
      without: [
        "Jumping randomly between tutorials without a cohesive plan",
        "Wasting 6+ months learning tools with declining industry demand",
        "Unsure how to explain career gaps or non-IT educational degrees",
        "Feeling overwhelmed and stuck due to conflicting internet advice",
      ],
      with: [
        "A customized 90-day learning roadmap built specifically for you",
        "Focusing strictly on in-demand tools companies are actively hiring for",
        "Clear narrative and strategy to bridge career gaps effectively",
        "Total confidence and clarity in every career step you take",
      ],
    },
    process: [
      {
        step: "01",
        title: "Submit Your Background Information",
        desc: "Share details about your education, current job, and what domains you are exploring.",
      },
      {
        step: "02",
        title: "1-on-1 Strategy Video Call",
        desc: "Join a 45-minute private video discussion with a senior IT mentor to explore your goals openly.",
      },
      {
        step: "03",
        title: "Custom Written Roadmap",
        desc: "Receive your structured action plan with recommended tools, courses, and project milestones.",
      },
      {
        step: "04",
        title: "Execute Your Plan with Confidence",
        desc: "Begin your learning journey with total focus, knowing exactly where you are heading.",
      },
    ],
    deliverables: [
      {
        title: "Personalized Career Roadmap Document",
        desc: "A clean, structured blueprint detailing the exact tools and steps to focus on.",
        icon: "Compass",
      },
      {
        title: "Salary & Career Growth Breakdown",
        desc: "Clear comparison of salary brackets and growth trajectories across different tech roles.",
        icon: "TrendingUp",
      },
      {
        title: "Recommended Project List",
        desc: "Curated beginner-to-intermediate project ideas that appeal to hiring managers.",
        icon: "ShieldCheck",
      },
      {
        title: "Session Video Recording",
        desc: "Full video recording of your counseling session to revisit whenever needed.",
        icon: "BookOpen",
      },
    ],
    targetAudience: [
      {
        title: "Confused Freshers & Students",
        desc: "Unsure which IT specialization to choose after graduating college.",
        icon: "GraduationCap",
      },
      {
        title: "Non-Tech Working Professionals",
        desc: "Working in sales, operations, or BPO and seeking a reliable transition into IT.",
        icon: "Compass",
      },
      {
        title: "Candidates with Career Gaps",
        desc: "Needing guidance on how to re-enter the job market with updated, marketable skills.",
        icon: "Users",
      },
    ],
    testimonial: {
      quote:
        "I had a 2-year career gap after my B.Com and had no idea how to enter IT. The counseling call gave me a crystal-clear 3-month roadmap for Data Analytics. Today, I'm working as a full-time Analyst at Tech Mahindra!",
      name: "Sneha Patel",
      role: "Non-IT to Data Analyst",
      company: "Tech Mahindra",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "6.2 LPA Career Switch",
    },
    faqs: [
      {
        question: "Can I enter the IT industry without a Computer Science degree?",
        answer:
          "Absolutely! Over 40% of IT hires come from non-CS backgrounds including Commerce, Arts, Mechanical, and Civil engineering. Companies care about your practical skills and portfolio.",
      },
      {
        question: "How do you help explain past career gaps?",
        answer:
          "We help you build a convincing narrative highlighting hands-on training, practical projects, and continuous learning that effectively bridges any gap.",
      },
      {
        question: "What if I still have questions after our call?",
        answer:
          "You receive direct WhatsApp access for 14 days following your session to clarify follow-up questions as you begin your roadmap.",
      },
    ],
  },

  "profile-marketing": {
    slug: "profile-marketing",
    title: "Direct Job Placement & Referral Drive",
    badge: "100% Free For Candidates",
    tagline: "We share your verified profile directly with hiring managers across 200+ partner companies.",
    icon: "Megaphone",
    heroImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&auto=format&fit=crop&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Stop waiting for weeks on public job portals. Our dedicated recruitment team connects your verified resume and project portfolio directly with active hiring managers and HR teams across 200+ corporate partners to get you fast-track interview invites.",
    whyItMatters: {
      title: "Access the Hidden Job Market Through Direct Referrals",
      description:
        "Over 65% of IT vacancies are filled through internal staffing partners and direct referrals before ever being advertised publicly. We put your profile in front of active decision-makers to bypass generic applicant queues.",
      highlights: [
        "Direct resume forwarding to verified HR managers and technical team leads",
        "Featured candidate listing in our exclusive corporate hiring network",
        "Dedicated placement coordinator to follow up and schedule interview dates",
        "100% free service for candidates — never any hidden placement fees",
      ],
    },
    metrics: [
      { label: "Corporate Partners", value: "200+ Firms" },
      { label: "Placement Success", value: "95%" },
      { label: "Interview Turnaround", value: "2-4 Weeks" },
      { label: "Cost to Candidate", value: "100% Free" },
    ],
    featureShowcases: [
      {
        title: "Direct HR & Team Lead Forwarding",
        description: "Your verified profile is sent straight to the inboxes of tech leads and talent acquisition heads with open headcount.",
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&auto=format&fit=crop&q=80",
        tag: "Priority Referral",
        benefits: ["Bypasses congested public job board queues", "Includes our verified technical endorsement", "Faster interview call scheduling"],
      },
      {
        title: "200+ Corporate Partner Hiring Drives",
        description: "Access ongoing hiring drives with leading IT service giants, product startups, and global capability centers (GCCs).",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
        tag: "Hiring Network",
        benefits: ["Regular exclusive weekend recruitment drives", "Immediate openings across entry and mid-level roles", "Opportunities in Noida, Bangalore, Hyderabad, Pune & Remote"],
      },
      {
        title: "End-to-End Interview & Offer Coordination",
        description: "Our team coordinates interview dates, collects feedback, and guides you through salary and paperwork finalization.",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&auto=format&fit=crop&q=80",
        tag: "Placement Support",
        benefits: ["Dedicated coordinator following up on your behalf", "Guidance through technical and HR rounds", "Assistance with offer letter verification"],
      },
    ],
    comparison: {
      without: [
        "Submitting hundreds of job portal applications with zero replies",
        "Waiting weeks without knowing if your resume was ever reviewed",
        "Navigating tricky background checks and salary talks alone",
        "Paying sketchy third-party placement agencies upfront fees",
      ],
      with: [
        "Direct submission to decision-makers with our technical endorsement",
        "Rapid interview scheduling typically within 2-4 weeks",
        "Complete guidance through all interview stages and offer signing",
        "100% free service sponsored entirely by our hiring company partners",
      ],
    },
    process: [
      {
        step: "01",
        title: "Profile & Skill Verification",
        desc: "We verify your resume, technical capabilities, and project portfolio to create your certified candidate card.",
      },
      {
        step: "02",
        title: "Match with Open Partner Requirements",
        desc: "Our placement specialists align your profile with active job requisitions across 200+ corporate partners.",
      },
      {
        step: "03",
        title: "Direct HR Referral Submission",
        desc: "We submit your profile directly to hiring managers with our priority recommendation.",
      },
      {
        step: "04",
        title: "Interview Rounds & Offer Securing",
        desc: "We coordinate your interview schedules, help you prepare, and guide you in securing your offer letter.",
      },
    ],
    deliverables: [
      {
        title: "Featured Candidate Listing",
        desc: "Priority spotlight in our corporate hiring network viewed by active recruiters.",
        icon: "Sparkles",
      },
      {
        title: "Direct Company Introductions",
        desc: "Referrals to job openings at top MNCs, mid-sized firms, and tech startups.",
        icon: "Megaphone",
      },
      {
        title: "Dedicated Placement Coordinator",
        desc: "A personal point of contact who manages company follow-ups and interview schedules.",
        icon: "Users",
      },
      {
        title: "Offer & Paperwork Guidance",
        desc: "Support through background verification, offer review, and joining formalities.",
        icon: "ShieldCheck",
      },
    ],
    targetAudience: [
      {
        title: "Job-Ready Candidates",
        desc: "Trained individuals ready to give interviews and join immediately with fresh technical skills.",
        icon: "Briefcase",
      },
      {
        title: "Exhausted Portal Applicants",
        desc: "Candidates tired of applying to hundreds of portal listings without feedback.",
        icon: "Megaphone",
      },
      {
        title: "Career Switchers Seeking Stability",
        desc: "Looking for a smooth, guided transition into their very first IT company role.",
        icon: "Compass",
      },
    ],
    testimonial: {
      quote:
        "After finishing my Full Stack training, Hire Nex shared my profile directly with three of their partner companies. Within 3 weeks, I completed my interview rounds and joined HCL Tech as a Full Stack Developer. The service was 100% free!",
      name: "Deepak Soni",
      role: "Full Stack Developer",
      company: "HCL Tech",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      rating: 5,
      salaryHike: "7.8 LPA Offer Letter",
    },
    faqs: [
      {
        question: "Is there any cost or commission charged to candidates?",
        answer:
          "No, never! Our placement assistance is 100% free for candidates. Our corporate hiring partners sponsor our platform when they hire talented candidates.",
      },
      {
        question: "Which companies recruit through Hire Nex IT Solutions?",
        answer:
          "We partner with 200+ companies including prominent IT service MNCs, consulting firms, financial tech institutions, and fast-growing product startups across India.",
      },
      {
        question: "How long does it typically take to secure an interview call?",
        answer:
          "Once your profile is verified and matched with active job requisitions, interview calls are typically arranged within 2 to 4 weeks.",
      },
    ],
  },
};
