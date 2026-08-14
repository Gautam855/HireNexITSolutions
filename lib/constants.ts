// ─── Brand ───
export const BRAND = {
  name: "Hire Nex IT Solutions",
  tagline: "Hire Smarter. Get Hired Faster.",
  description:
    "Hire Nex IT Solutions is a leading IT staffing agency connecting verified tech talent with global companies across IT, Engineering, and Business roles.",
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

// ─── Services (IT Staffing Services) ───
export interface Service {
  icon: string;
  title: string;
  description: string;
  slug: string;
  features: string[];
  popular?: boolean;
}

export const SERVICES: Service[] = [
  {
    icon: "GraduationCap",
    title: "Online Training",
    description:
      "Comprehensive IT training programs tailored to industry demands — from beginner to expert level.",
    slug: "online-training",
    features: [
      "Live Interactive Sessions",
      "Recorded Materials",
      "Certification Support",
      "Expert Instructors",
    ],
  },
  {
    icon: "FileText",
    title: "Resume Building",
    description:
      "Professional resume optimization to make you stand out to employers and pass ATS screening.",
    slug: "resume-building",
    features: [
      "ATS-Optimized Format",
      "Industry Keywords",
      "Professional Review",
      "Multiple Revisions",
    ],
  },
  {
    icon: "UserCheck",
    title: "Interview Support",
    description:
      "Mock interviews and preparation to boost your confidence and land your dream job.",
    slug: "interview-support",
    features: [
      "Mock Interview Sessions",
      "Feedback & Tips",
      "Industry-Specific Prep",
      "Confidence Building",
    ],
    popular: true,
  },
  {
    icon: "Terminal",
    title: "Coding Test Support",
    description:
      "Technical assessment preparation and practice sessions with real-world coding challenges.",
    slug: "coding-test-support",
    features: [
      "Practice Problems",
      "Code Review",
      "Algorithm Training",
      "Real-time Support",
    ],
  },
  {
    icon: "Headphones",
    title: "Job Support",
    description:
      "On-demand assistance for your current job responsibilities — task completion, guidance, and mentoring.",
    slug: "job-support",
    features: [
      "Task Completion Help",
      "Technical Guidance",
      "Project Support",
      "24/7 Availability",
    ],
  },
  {
    icon: "Linkedin",
    title: "LinkedIn Optimization",
    description:
      "Enhance your professional presence on LinkedIn to attract recruiters and open doors to opportunities.",
    slug: "linkedin-optimization",
    features: [
      "Profile Enhancement",
      "Keyword Optimization",
      "Professional Headline",
      "Visibility Strategies",
    ],
  },
  {
    icon: "Compass",
    title: "Career Counseling",
    description:
      "Personalized guidance to navigate your IT career path and make the right decisions.",
    slug: "career-counseling",
    features: [
      "Career Path Planning",
      "Skill Gap Analysis",
      "Industry Insights",
      "Goal Setting",
    ],
  },
  {
    icon: "Megaphone",
    title: "Profile Marketing",
    description:
      "Strategic promotion of your professional profile to maximize visibility with hiring managers.",
    slug: "profile-marketing",
    features: [
      "Direct Hiring Access",
      "Referral Opportunities",
      "Job Portal Visibility",
      "Career Website Listing",
    ],
  },
];

// ─── Training Programs ───
export interface TrainingProgram {
  icon: string;
  title: string;
  slug: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  { icon: "BarChart3", title: "Business Analyst", slug: "business-analyst" },
  { icon: "LineChart", title: "Data Analyst", slug: "data-analyst" },
  { icon: "Microscope", title: "Data Scientist", slug: "data-scientist" },
  { icon: "Bot", title: "ML Engineer", slug: "machine-learning" },
  { icon: "Coffee", title: "Java Developer", slug: "java-developer" },
  { icon: "Code2", title: "Python Developer", slug: "python-developer" },
  { icon: "Laptop", title: "Software Developer", slug: "software-developer" },
  { icon: "ClipboardList", title: "Project Manager", slug: "project-manager" },
];

// ─── Process Steps ───
export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Apply",
    description:
      "Submit your resume and join our talent pool — it's completely free and takes just 2 minutes.",
    icon: "Upload",
  },
  {
    step: 2,
    title: "Get Trained",
    description:
      "Upskill with our expert-led training programs tailored to industry demands and real job roles.",
    icon: "BookOpen",
  },
  {
    step: 3,
    title: "Get Prepared",
    description:
      "We optimize your resume, LinkedIn, and prep you for interviews with mock sessions and feedback.",
    icon: "Target",
  },
  {
    step: 4,
    title: "Get Hired",
    description:
      "We market your profile to top companies and connect you with the right opportunity, fast.",
    icon: "Trophy",
  },
] as const;

// ─── Career Landing Destinations ───
export const CAREER_DESTINATIONS = [
  {
    icon: "Building2",
    title: "Fortune 500 Companies",
    description:
      "Join leading Fortune 500 companies and work on cutting-edge projects with industry leaders.",
  },
  {
    icon: "Rocket",
    title: "Innovative Startups",
    description:
      "Be part of dynamic startup environments where innovation meets opportunity and growth.",
  },
  {
    icon: "Briefcase",
    title: "Consulting Firms",
    description:
      "Work with top consulting firms and help businesses transform their technology landscape.",
  },
  {
    icon: "Heart",
    title: "Healthcare Technology",
    description:
      "Make an impact in healthcare technology, improving patient care through innovative solutions.",
  },
  {
    icon: "Landmark",
    title: "Financial Services",
    description:
      "Build secure and scalable solutions in the financial services and fintech industry.",
  },
  {
    icon: "CloudCog",
    title: "Cloud & SaaS",
    description:
      "Work with cloud-native companies and SaaS platforms shaping the future of technology.",
  },
] as const;

// ─── Stats ───
export const STATS = [
  { value: 500, suffix: "+", label: "Successful Placements", icon: "FolderCheck" },
  { value: 200, suffix: "+", label: "Partner Companies", icon: "Building" },
  { value: 95, suffix: "%", label: "Placement Rate", icon: "TrendingUp" },
  { value: 50, suffix: "+", label: "Training Programs", icon: "GraduationCap" },
] as const;

// ─── Certifications / Trust Badges ───
export const CERTIFICATIONS = [
  "ISO 9001 Certified",
  "NASSCOM Member",
  "E-Verify Partner",
  "Skill India Partner",
  "Microsoft Partner",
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
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Prateek Singh",
    role: "Sr Data Analyst",
    company: "Fortune 500",
    quote:
      "Hire Nex transformed my career. Their training was industry-relevant and the placement support was exceptional. Within weeks of completing the program, I landed my dream role.",
    rating: 5,
    avatar: "PS",
  },
  {
    id: 2,
    name: "Sneha Gupta",
    role: "Java Developer",
    company: "TCS",
    quote:
      "The interview preparation and coding support from Hire Nex was a game-changer. The mock sessions gave me the confidence I needed. Highly recommend their services!",
    rating: 5,
    avatar: "SG",
  },
  {
    id: 3,
    name: "Rahul Kapoor",
    role: "Business Analyst",
    company: "Deloitte",
    quote:
      "From resume optimization to interview prep, Hire Nex covered everything. Their team truly understands what companies are looking for. Got placed in 3 weeks!",
    rating: 5,
    avatar: "RK",
  },
  {
    id: 4,
    name: "Anita Sharma",
    role: "Python Developer",
    company: "Infosys",
    quote:
      "The career counseling and profile marketing really set Hire Nex apart. They didn't just help me get a job — they helped me build a career path.",
    rating: 5,
    avatar: "AS",
  },
];

// ─── Why Choose Us ───
export const WHY_CHOOSE_US = [
  {
    icon: "Zap",
    title: "Immediate Access",
    description:
      "Get connected to qualified opportunities and industry mentors instantly — no waiting.",
  },
  {
    icon: "Target",
    title: "Proven Track Record",
    description:
      "500+ successful placements across top IT companies with a 95% placement rate.",
  },
  {
    icon: "Trophy",
    title: "Industry Expertise",
    description:
      "Deep knowledge across IT, Engineering, Data Science, Cloud, and Business roles.",
  },
  {
    icon: "Heart",
    title: "Candidate-First Approach",
    description:
      "We invest in your growth — from training to placement, we're with you every step.",
  },
] as const;

// ─── Blog Previews ───
export const BLOG_POSTS = [
  {
    id: 1,
    title: "How to Crack Your First IT Job in 2026",
    excerpt:
      "A step-by-step guide for freshers and career switchers to land their first role in the tech industry.",
    category: "Career",
    date: "Aug 10, 2026",
    readTime: "5 min read",
    slug: "crack-first-it-job-2026",
  },
  {
    id: 2,
    title: "Top 10 In-Demand IT Skills Employers Want Right Now",
    excerpt:
      "From AI/ML to cloud computing — discover which skills are driving the most demand in today's job market.",
    category: "Skills",
    date: "Aug 5, 2026",
    readTime: "7 min read",
    slug: "in-demand-it-skills-2026",
  },
  {
    id: 3,
    title: "Resume Mistakes That Cost You the Interview",
    excerpt:
      "Avoid these common resume pitfalls that recruiters spot immediately and learn how to fix them.",
    category: "Resume Tips",
    date: "Jul 28, 2026",
    readTime: "6 min read",
    slug: "resume-mistakes-to-avoid",
  },
];
