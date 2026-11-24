// ─── Brand ───
export const BRAND = {
  name: "HireNex IT Solutions",
  tagline: "Learn IT Skills. Get Placed in Top Companies.",
  description:
    "HireNex IT Solutions helps students, freshers, and professionals learn in-demand tech skills, prepare for interviews, and get hired by great companies.",
  email: "info@hirenexitsolutions.com",
  phone: "+91 8982234590",
  whatsapp: "+918982234590",
  address: "971 US Highway 202N, Ste R, Branchburg, New Jersey 08876",
  socials: {
    linkedin: "https://www.linkedin.com/company/hirenex-it-solutions-llc/",
    twitter: "https://twitter.com/hirenex",
    instagram: "https://www.instagram.com/hirenexitsolutionsllc",
  },
} as const;

// ─── Navigation ───
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Training", href: "/training" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

// ─── Services ───
export interface Service {
  icon: string;
  title: string;
  description: string;
  slug: string;
  features: string[];
  image: string;
  popular?: boolean;
}

export const SERVICES: Service[] = [
  {
    icon: "GraduationCap",
    title: "Online IT Training",
    description:
      "Learn live with friendly expert teachers. We teach you from basic to advanced with simple practical classes.",
    slug: "online-training",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    features: [
      "Live Classes on Zoom/Google Meet",
      "Recorded Videos for Lifetime Access",
      "Course Completion Certificate",
      "Doubt Clearing & Friendly Teachers",
    ],
  },
  {
    icon: "FileText",
    title: "Resume Making",
    description:
      "We make your resume look professional and easy to read so companies select you for interviews.",
    slug: "resume-building",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80",
    features: [
      "ATS Friendly Format (Passes Computer Scanners)",
      "Highlights Your Projects & Strengths",
      "Clean & Modern Design",
      "Unlimited Edits until you are happy",
    ],
  },
  {
    icon: "UserCheck",
    title: "Interview Practice",
    description:
      "Practice real interview questions with senior IT people before your actual company interview.",
    slug: "interview-support",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&auto=format&fit=crop&q=80",
    features: [
      "1-on-1 Practice Mock Calls",
      "Friendly Feedback on your Answers",
      "HR & Technical Questions Covered",
      "Boosts your speaking confidence",
    ],
    popular: true,
  },
  {
    icon: "Terminal",
    title: "Coding Test Help",
    description:
      "Learn how to solve coding and computer test questions easily so you can pass company rounds.",
    slug: "coding-test-support",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    features: [
      "Step-by-step problem solving",
      "Top repeated questions bank",
      "Live doubt clearing with seniors",
      "Simple tips to solve code faster",
    ],
  },
  {
    icon: "Headphones",
    title: "On-The-Job Help",
    description:
      "Got a new job and feeling stuck with office work? Our senior mentors guide you daily so you work without stress.",
    slug: "job-support",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
    features: [
      "Daily work task guidance",
      "Help with code bugs and project tasks",
      "100% private and confidential",
      "Friendly mentors available when you need",
    ],
  },
  {
    icon: "Linkedin",
    title: "LinkedIn Profile Setup",
    description:
      "We improve your LinkedIn profile so HR and recruiters find you directly and send you job offers.",
    slug: "linkedin-optimization",
    image: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=800&auto=format&fit=crop&q=80",
    features: [
      "Professional headline & bio writing",
      "Custom banner design for your profile",
      "Add right skill tags so HR finds you",
      "Message templates to message HR",
    ],
  },
  {
    icon: "Compass",
    title: "Career Guidance",
    description:
      "Confused which IT course or job is best for you? Talk 1-on-1 with an expert to choose the right path.",
    slug: "career-counseling",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80",
    features: [
      "Simple step-by-step roadmap",
      "Salary guidance for each role",
      "Best path for freshers & non-IT folks",
      "Clear answers to all your career doubts",
    ],
  },
  {
    icon: "Megaphone",
    title: "Direct Job Placement",
    description:
      "We share your resume directly with hiring managers across our 200+ partner companies to get you interview calls fast.",
    slug: "profile-marketing",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80",
    features: [
      "Direct connect with hiring companies",
      "No waiting for months on job portals",
      "Interview scheduling help",
      "100% Free for candidates to join",
    ],
  },
];

// ─── Training Programs ───
export interface TrainingProgram {
  icon: string;
  title: string;
  slug: string;
  category?: "Data & AI" | "Software & Cloud" | "Management & Analysis";
  skills?: string[];
  tag?: string;
  duration?: string;
  image: string;
  description?: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    icon: "BarChart3",
    title: "Business Analyst",
    slug: "business-analyst",
    category: "Management & Analysis",
    skills: ["Agile Basics", "JIRA Tool", "SQL Queries", "Project Planning"],
    tag: "No Coding Needed",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
    description: "Learn how to understand client needs, make simple project plans, and work with tech teams.",
  },
  {
    icon: "LineChart",
    title: "Data Analyst",
    slug: "data-analyst",
    category: "Data & AI",
    skills: ["Excel", "SQL", "Power BI", "Tableau Charts"],
    tag: "High Demand",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
    description: "Learn to make beautiful charts and dashboards from numbers and data using Excel, SQL, and Power BI.",
  },
  {
    icon: "Microscope",
    title: "Data Scientist",
    slug: "data-scientist",
    category: "Data & AI",
    skills: ["Python", "Machine Learning", "Data Analysis", "Statistics"],
    tag: "Top Salary",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=900&auto=format&fit=crop&q=80",
    description: "Learn to build smart computer models in Python that can predict trends and business outcomes.",
  },
  {
    icon: "Bot",
    title: "AI & ML Engineer",
    slug: "machine-learning",
    category: "Data & AI",
    skills: ["Python AI", "Neural Networks", "Chatbots & LLMs", "Cloud AI"],
    tag: "Trending Tech",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80",
    description: "Learn how to build modern AI tools, ChatGPT-like apps, and smart computer vision systems.",
  },
  {
    icon: "Coffee",
    title: "Java Developer",
    slug: "java-developer",
    category: "Software & Cloud",
    skills: ["Core Java", "Spring Boot", "Databases", "Web Services"],
    tag: "Evergreen Jobs",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&auto=format&fit=crop&q=80",
    description: "Learn Java and Spring Boot to build secure, large-scale software for banks and big companies.",
  },
  {
    icon: "Code2",
    title: "Python Developer",
    slug: "python-developer",
    category: "Software & Cloud",
    skills: ["Python Basics", "Web Apps (Django)", "APIs", "Databases"],
    tag: "Easy to Learn",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&auto=format&fit=crop&q=80",
    description: "Learn Python from scratch to build fast web applications and automate daily computer tasks.",
  },
  {
    icon: "Laptop",
    title: "Software Developer",
    slug: "software-developer",
    category: "Software & Cloud",
    skills: ["HTML / CSS", "React JS", "Node JS", "Full Stack"],
    tag: "Most Popular",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80",
    description: "Learn to build complete websites and mobile web apps from the front screen to the backend server.",
  },
  {
    icon: "ClipboardList",
    title: "Project Manager",
    slug: "project-manager",
    category: "Management & Analysis",
    skills: ["Scrum Master", "Team Planning", "JIRA", "Communication"],
    tag: "Leadership",
    duration: "4 Weeks",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=900&auto=format&fit=crop&q=80",
    description: "Learn how to manage team deadlines, organize daily work tasks, and lead software teams smoothly.",
  },
];

// ─── Process Steps ───
export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Sign Up for Free",
    description:
      "Send us your details or resume. It takes only 2 minutes and is 100% free.",
    icon: "Upload",
  },
  {
    step: 2,
    title: "Learn & Build Skills",
    description:
      "Join our live simple classes and build real hands-on projects with friendly teachers.",
    icon: "BookOpen",
  },
  {
    step: 3,
    title: "Get Interview Ready",
    description:
      "We fix your resume, update your LinkedIn, and practice real interview questions with you.",
    icon: "Target",
  },
  {
    step: 4,
    title: "Get Hired & Start Job",
    description:
      "We introduce you to hiring companies so you clear interviews and get your job offer letter.",
    icon: "Trophy",
  },
] as const;

// ─── Career Landing Destinations ───
export const CAREER_DESTINATIONS = [
  {
    icon: "Building2",
    title: "Top IT MNCs",
    description:
      "Join big multinational IT companies with great work culture, stable jobs, and nice salary packages.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
  },
  {
    icon: "Rocket",
    title: "Growing Tech Startups",
    description:
      "Work in fast-growing tech companies where you learn quickly and get fast promotions.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
  },
  {
    icon: "Briefcase",
    title: "Consulting Agencies",
    description:
      "Work on exciting global client projects with top IT consulting and software service companies.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80",
  },
  {
    icon: "Heart",
    title: "Healthcare Tech",
    description:
      "Build helpful software and apps that support doctors, hospitals, and patient healthcare.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
  },
  {
    icon: "Landmark",
    title: "Banking & Finance",
    description:
      "Work on secure payment apps, banking websites, and financial technology platforms.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80",
  },
  {
    icon: "CloudCog",
    title: "Cloud & Software Companies",
    description:
      "Work on modern cloud platforms and software products used by millions of daily users.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
  },
] as const;

// ─── Stats ───
export const STATS = [
  { value: 500, suffix: "+", label: "Students Placed", icon: "FolderCheck" },
  { value: 200, suffix: "+", label: "Hiring Partner Companies", icon: "Building" },
  { value: 95, suffix: "%", label: "Placement Success Rate", icon: "TrendingUp" },
  { value: 50, suffix: "+", label: "Skill Courses", icon: "GraduationCap" },
] as const;

// ─── Certifications ───
export const CERTIFICATIONS = [
  "ISO 9001 Certified Quality",
  "NASSCOM Member Agency",
  "E-Verify Verified Partner",
  "Skill India Training Partner",
  "Microsoft Recognized Partner",
] as const;

// ─── Testimonials ───
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
  photo: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Aarav Singhania",
    role: "Cloud DevOps Engineer",
    company: "Placed at AWS (Amazon)",
    quote:
      "The hands-on cloud labs and real CI/CD deployment projects made all the difference. HireNex mentors prepared me thoroughly for system design and scenario-based interviews.",
    rating: 5,
    avatar: "AS",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Pooja Iyer",
    role: "Senior Data Analyst",
    company: "Placed at Deloitte",
    quote:
      "I transitioned from a non-tech background into analytics smoothly. The mock interviews and SQL + PowerBI case studies gave me the confidence to crack Deloitte's technical round in one shot!",
    rating: 5,
    avatar: "PI",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    role: "Full Stack React Developer",
    company: "Placed at Salesforce",
    quote:
      "HireNex completely revamped my resume and taught modern enterprise architecture. The mentor reviews matched exactly what Salesforce asked in their technical coding rounds.",
    rating: 5,
    avatar: "RD",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Sneha Mukherjee",
    role: "Business Intelligence Specialist",
    company: "Placed at Accenture",
    quote:
      "The 1-on-1 resume optimization and LinkedIn positioning got recruiters reaching out directly. Within 5 weeks of completing my training, I received two offer letters!",
    rating: 5,
    avatar: "SM",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Karanvir Oberoi",
    role: "QA Automation Engineer",
    company: "Placed at Cisco Systems",
    quote:
      "From building Selenium & Cypress automated testing frameworks to clearing technical manager rounds, HireNex guidance was outstanding at every stage.",
    rating: 5,
    avatar: "KO",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Ananya Bhattacharya",
    role: "AI & Machine Learning Engineer",
    company: "Placed at Morgan Stanley",
    quote:
      "Coming from an academic background, I lacked enterprise project exposure. HireNex gave me production-grade ML projects and executive interview coaching that sealed the deal.",
    rating: 5,
    avatar: "AB",
    photo: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=300&auto=format&fit=crop&q=80",
  },
];

// ─── Why Choose Us ───
export const WHY_CHOOSE_US = [
  {
    icon: "Zap",
    title: "Direct Job Opportunities",
    description:
      "Get connected directly to active hiring companies and expert mentors without waiting for months.",
  },
  {
    icon: "Target",
    title: "Proven 95% Success",
    description:
      "Over 500+ candidates have successfully landed high-paying IT jobs through our simple guidance.",
  },
  {
    icon: "Trophy",
    title: "Friendly Senior Mentors",
    description:
      "Learn from friendly working professionals who explain everything simply from scratch.",
  },
  {
    icon: "Heart",
    title: "Support at Every Step",
    description:
      "We stay by your side from day 1 of learning, through your interview rounds, to your first day at work.",
  },
] as const;

// ─── Blog Previews ───
export const BLOG_POSTS = [
  {
    id: 1,
    title: "Simple Guide to Getting Your First IT Job in 2026",
    excerpt:
      "A clear step-by-step roadmap for freshers and non-IT students to start a successful career in software and data.",
    category: "Career Guide",
    date: "Aug 10, 2026",
    readTime: "4 min read",
    slug: "crack-first-it-job-2026",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Top 5 Easy IT Skills That Companies Are Hiring For",
    excerpt:
      "Discover which skills are easiest to learn and have the highest demand in top companies right now.",
    category: "Skills to Learn",
    date: "Aug 5, 2026",
    readTime: "5 min read",
    slug: "in-demand-it-skills-2026",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Common Resume Mistakes and How to Fix Them Easily",
    excerpt:
      "Avoid these 4 simple resume mistakes so companies invite you for interviews instead of rejecting your application.",
    category: "Resume Tips",
    date: "Jul 28, 2026",
    readTime: "4 min read",
    slug: "resume-mistakes-to-avoid",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80",
  },
];
