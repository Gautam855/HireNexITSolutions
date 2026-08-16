// ─── Brand ───
export const BRAND = {
  name: "Hire Nex IT Solutions",
  tagline: "Learn IT Skills. Get Placed in Top Companies.",
  description:
    "Hire Nex IT Solutions helps students, freshers, and professionals learn in-demand tech skills, prepare for interviews, and get hired by great companies.",
  email: "info@hirenex.com",
  phone: "+91 98XXX XXXXX",
  whatsapp: "+919800000000",
  address: "Noida, Uttar Pradesh, India",
  socials: {
    linkedin: "https://linkedin.com/company/hirenex",
    twitter: "https://twitter.com/hirenex",
    instagram: "https://instagram.com/hirenex",
    facebook: "https://facebook.com/hirenex",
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
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80",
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
    duration: "8 Weeks",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    description: "Learn how to understand client needs, make simple project plans, and work with tech teams.",
  },
  {
    icon: "LineChart",
    title: "Data Analyst",
    slug: "data-analyst",
    category: "Data & AI",
    skills: ["Excel", "SQL", "Power BI", "Tableau Charts"],
    tag: "High Demand",
    duration: "10 Weeks",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    description: "Learn to make beautiful charts and dashboards from numbers and data using Excel, SQL, and Power BI.",
  },
  {
    icon: "Microscope",
    title: "Data Scientist",
    slug: "data-scientist",
    category: "Data & AI",
    skills: ["Python", "Machine Learning", "Data Analysis", "Statistics"],
    tag: "Top Salary",
    duration: "12 Weeks",
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80",
    description: "Learn to build smart computer models in Python that can predict trends and business outcomes.",
  },
  {
    icon: "Bot",
    title: "AI & ML Engineer",
    slug: "machine-learning",
    category: "Data & AI",
    skills: ["Python AI", "Neural Networks", "Chatbots & LLMs", "Cloud AI"],
    tag: "Trending Tech",
    duration: "14 Weeks",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    description: "Learn how to build modern AI tools, ChatGPT-like apps, and smart computer vision systems.",
  },
  {
    icon: "Coffee",
    title: "Java Developer",
    slug: "java-developer",
    category: "Software & Cloud",
    skills: ["Core Java", "Spring Boot", "Databases", "Web Services"],
    tag: "Evergreen Jobs",
    duration: "10 Weeks",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
    description: "Learn Java and Spring Boot to build secure, large-scale software for banks and big companies.",
  },
  {
    icon: "Code2",
    title: "Python Developer",
    slug: "python-developer",
    category: "Software & Cloud",
    skills: ["Python Basics", "Web Apps (Django)", "APIs", "Databases"],
    tag: "Easy to Learn",
    duration: "10 Weeks",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
    description: "Learn Python from scratch to build fast web applications and automate daily computer tasks.",
  },
  {
    icon: "Laptop",
    title: "Software Developer",
    slug: "software-developer",
    category: "Software & Cloud",
    skills: ["HTML / CSS", "React JS", "Node JS", "Full Stack"],
    tag: "Most Popular",
    duration: "12 Weeks",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
    description: "Learn to build complete websites and mobile web apps from the front screen to the backend server.",
  },
  {
    icon: "ClipboardList",
    title: "Project Manager",
    slug: "project-manager",
    category: "Management & Analysis",
    skills: ["Scrum Master", "Team Planning", "JIRA", "Communication"],
    tag: "Leadership",
    duration: "8 Weeks",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80",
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
    name: "Prateek Singh",
    role: "Data Analyst",
    company: "Placed at Fortune 500",
    quote:
      "I was completely new to data tools. The teachers taught everything in simple language with practical examples. Within 4 weeks of completing my training, I got my job offer letter!",
    rating: 5,
    avatar: "PS",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Sneha Gupta",
    role: "Java Developer",
    company: "Placed at TCS",
    quote:
      "The mock interview sessions gave me so much confidence. Earlier I used to get nervous in interviews, but Hire Nex helped me practice real questions until I cleared my TCS interview easily.",
    rating: 5,
    avatar: "SG",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Rahul Kapoor",
    role: "Business Analyst",
    company: "Placed at Deloitte",
    quote:
      "They completely remade my resume and updated my LinkedIn profile. Suddenly recruiters started messaging me directly for interview calls. The team is super helpful and supportive.",
    rating: 5,
    avatar: "RK",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Anita Sharma",
    role: "Python Developer",
    company: "Placed at Infosys",
    quote:
      "I came from a non-IT background. Hire Nex made the learning journey so simple and stress-free. From day 1 to getting placed at Infosys, they guided me at every single step.",
    rating: 5,
    avatar: "AS",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Rohan Mehta",
    role: "Machine Learning Engineer",
    company: "Placed at Cognizant",
    quote:
      "The real hands-on projects we built in class made my resume stand out. When the interviewer asked me technical questions, I answered easily because we had already practiced them.",
    rating: 5,
    avatar: "RM",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "Priya Verma",
    role: "Cloud Specialist",
    company: "Placed at Capgemini",
    quote:
      "Even after I joined my new job, their on-the-job support helped me understand my office work easily during my initial weeks. Truly the best support team!",
    rating: 5,
    avatar: "PV",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80",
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
