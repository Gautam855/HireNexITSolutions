export interface TrainingDetail {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  icon: string;
  heroImage: string;
  heroDescription: string;
  duration: string;
  format: string;
  level: string;
  averageSalary: string;
  targetRoles: string[];
  skills: string[];
  tools: string[];
  modules: {
    number: string;
    title: string;
    duration: string;
    topics: string[];
  }[];
  capstoneProjects: {
    title: string;
    desc: string;
    tools: string[];
  }[];
  prerequisites: string;
  careerOutcomes: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const DETAILED_TRAINING_PROGRAMS: Record<string, TrainingDetail> = {
  "business-analyst": {
    slug: "business-analyst",
    title: "Business Analyst Training & Placement",
    badge: "No Coding Experience Needed",
    tagline: "Learn how to plan software projects and talk with clients.",
    icon: "BarChart3",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "A Business Analyst understands what a client wants and explains it simply to the software development team. This role requires zero coding and is one of the easiest ways for non-IT and freshers to get into top IT companies.",
    duration: "8 Weeks",
    format: "Live Online Classes + Real Projects",
    level: "Beginner Friendly (Zero Coding)",
    averageSalary: "₹6.5 - ₹14 LPA / $80k - $110k",
    targetRoles: ["Business Analyst", "Product Analyst", "Agile Coordinator", "Scrum BA"],
    skills: ["Understanding Client Needs", "Writing User Stories", "JIRA Tool", "SQL Queries", "Flowcharts (BPMN)"],
    tools: ["JIRA", "Confluence", "Figma", "Draw.io", "SQL", "Excel", "Power BI"],
    modules: [
      {
        number: "01",
        title: "Basics of Software Projects & BA Role",
        duration: "Week 1 - 2",
        topics: [
          "What does a Business Analyst do every day in an IT company?",
          "How software projects are built: Agile vs Scrum vs Waterfall",
          "How to talk to clients and ask the right questions",
        ],
      },
      {
        number: "02",
        title: "Writing Project Documents & Flowcharts",
        duration: "Week 3 - 4",
        topics: [
          "How to write clear Business Requirement Documents (BRD)",
          "Writing simple User Stories that developers can understand",
          "Drawing easy flowcharts and process diagrams using Draw.io",
        ],
      },
      {
        number: "03",
        title: "Using JIRA & Simple SQL Data Queries",
        duration: "Week 5 - 6",
        topics: [
          "How to use JIRA tool to assign tasks and track sprint progress",
          "Running daily standup meetings and backlog planning",
          "Simple SQL queries to view and extract data from databases",
        ],
      },
      {
        number: "04",
        title: "User Testing & Real Project Practice",
        duration: "Week 7 - 8",
        topics: [
          "User Acceptance Testing (UAT) to check if software works properly",
          "Complete real-world mobile app project from scratch",
          "Resume preparation, LinkedIn polish, and 1-on-1 mock interviews",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Banking App Loan Feature Planning",
        desc: "Write complete project documents, user stories, and flowcharts for a digital loan approval app.",
        tools: ["JIRA", "Figma", "Confluence", "Draw.io"],
      },
      {
        title: "Hospital Patient Record System",
        desc: "Design the step-by-step workflow for a digital doctor appointment and medical record system.",
        tools: ["SQL", "JIRA", "Power BI", "Excel"],
      },
    ],
    prerequisites: "No coding background needed. Good communication and listening skills are enough.",
    careerOutcomes: [
      "Confidently write project plans, user stories, and documents",
      "Manage software task boards and sprints in JIRA tool",
      "Run simple SQL queries to verify data for business teams",
    ],
    faqs: [
      {
        question: "Do I need to know computer programming to do this course?",
        answer:
          "Not at all! Business Analysis does not require writing code. You focus on communication, planning, documentation, and simple tools like JIRA and Excel.",
      },
    ],
  },

  "data-analyst": {
    slug: "data-analyst",
    title: "Data Analyst Career Course",
    badge: "Most Popular for Freshers",
    tagline: "Learn to turn numbers and data into helpful visual charts.",
    icon: "LineChart",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Every company has lots of sales and user data. A Data Analyst uses Excel, SQL, and Power BI to build colorful dashboards that help business managers make smart decisions.",
    duration: "10 Weeks",
    format: "Live Online Classes + Projects",
    level: "Beginner to Advanced",
    averageSalary: "₹6 - ₹14 LPA / $75k - $110k",
    targetRoles: ["Data Analyst", "BI Specialist", "Business Data Analyst", "Reporting Analyst"],
    skills: ["Advanced Excel", "SQL Databases", "Power BI Dashboards", "Tableau", "Python Basics", "Charts & Graphs"],
    tools: ["PostgreSQL", "Power BI", "Tableau", "Python", "Excel", "Jupyter"],
    modules: [
      {
        number: "01",
        title: "Excel for Business & Basic Statistics",
        duration: "Week 1 - 2",
        topics: [
          "Essential Excel formulas: VLOOKUP, XLOOKUP, INDEX/MATCH",
          "Pivot tables, slicers, and summary reports",
          "Understanding averages, percentages, and business metrics",
        ],
      },
      {
        number: "02",
        title: "SQL Queries & Database Management",
        duration: "Week 3 - 4",
        topics: [
          "Writing SQL queries to extract data from tables (SELECT, WHERE, JOIN)",
          "Grouping numbers, counting, and filtering records easily",
          "Working with large datasets with thousands of rows",
        ],
      },
      {
        number: "03",
        title: "Python for Data Cleaning",
        duration: "Week 5 - 7",
        topics: [
          "Python basics for data (Pandas and NumPy libraries)",
          "Fixing missing values and cleaning messy datasets",
          "Creating automatic data summary charts in Python",
        ],
      },
      {
        number: "04",
        title: "Power BI & Tableau Dashboard Creation",
        duration: "Week 8 - 10",
        topics: [
          "Connecting Excel and SQL data directly into Power BI",
          "Building interactive visual charts and KPI scorecards",
          "Complete portfolio project and mock interview preparation",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Amazon-Style E-Commerce Sales Dashboard",
        desc: "Analyze customer orders and build an interactive Power BI dashboard tracking monthly sales and top products.",
        tools: ["Excel", "SQL", "Power BI", "Python"],
      },
      {
        title: "Customer Churn & Retention Analytics",
        desc: "Find out why customers leave a subscription app using SQL queries and Tableau charts.",
        tools: ["PostgreSQL", "Tableau", "Excel"],
      },
    ],
    prerequisites: "Basic computer familiarity and comfort working with numbers and tables.",
    careerOutcomes: [
      "Write SQL queries to find and organize data quickly",
      "Build attractive, interactive executive dashboards in Power BI",
      "Confidently pass Data Analyst technical interviews",
    ],
    faqs: [
      {
        question: "Is high-level mathematics required for Data Analytics?",
        answer:
          "No! You only need simple school-level math (percentages, averages, addition/subtraction). We teach everything step-by-step.",
      },
    ],
  },

  "data-scientist": {
    slug: "data-scientist",
    title: "Data Science & Machine Learning Course",
    badge: "High Salary Growth",
    tagline: "Learn to build smart computer models that predict future trends.",
    icon: "Microscope",
    heroImage: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Learn Python, data analysis, and predictive machine learning models. Discover how Netflix recommends movies and how banks predict loan defaults using data science.",
    duration: "12 Weeks",
    format: "Live Online + Hands-On Coding",
    level: "Beginner to Intermediate",
    averageSalary: "₹9 - ₹22 LPA / $100k - $150k",
    targetRoles: ["Data Scientist", "Machine Learning Specialist", "AI Analyst"],
    skills: ["Python Programming", "Machine Learning", "Data Science", "Predictive Modeling", "Model Evaluation"],
    tools: ["Python", "Scikit-Learn", "Pandas", "NumPy", "SQL", "Streamlit", "Git"],
    modules: [
      {
        number: "01",
        title: "Python for Data Science",
        duration: "Week 1 - 3",
        topics: [
          "Python basics, data structures, and loops",
          "Working with data tables using Pandas and NumPy",
          "Finding patterns and creating visual graphs from raw numbers",
        ],
      },
      {
        number: "02",
        title: "Machine Learning Algorithms Made Simple",
        duration: "Week 4 - 7",
        topics: [
          "Predicting prices with Regression models",
          "Classifying data with Decision Trees and Random Forests",
          "How to check if your computer model is accurate",
        ],
      },
      {
        number: "03",
        title: "Natural Language & Text Processing",
        duration: "Week 8 - 10",
        topics: [
          "Analyzing customer review sentiment (Positive vs Negative)",
          "Building simple movie and product recommendation systems",
        ],
      },
      {
        number: "04",
        title: "Deploying Models & Portfolio Building",
        duration: "Week 11 - 12",
        topics: [
          "Turning your Python model into a clickable web app with Streamlit",
          "Publishing your code on GitHub to show to employers",
          "Resume polish and 1-on-1 mock interviews",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "House Price & Loan Approval Predictor",
        desc: "Build a web app in Python that predicts real estate prices based on location and size.",
        tools: ["Python", "Scikit-Learn", "Streamlit", "Pandas"],
      },
    ],
    prerequisites: "Basic logical thinking. We provide a self-paced Python basics prep module before live classes start.",
    careerOutcomes: [
      "Build predictive models in Python from scratch",
      "Deploy models into simple web applications",
      "Clear Data Science interview rounds confidently",
    ],
    faqs: [
      {
        question: "Can beginners learn Data Science?",
        answer:
          "Yes! We explain machine learning using simple everyday analogies so you understand the logic without feeling lost.",
      },
    ],
  },

  "machine-learning": {
    slug: "machine-learning",
    title: "AI & Machine Learning Course",
    badge: "Trending Tech in 2026",
    tagline: "Learn how to build smart AI tools and ChatGPT-like apps.",
    icon: "Bot",
    heroImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Learn modern AI, Deep Learning, and Generative AI from the ground up. Build your own AI chatbots, image recognition models, and smart tools using Python and PyTorch.",
    duration: "14 Weeks",
    format: "Live Online Classes + Projects",
    level: "Intermediate",
    averageSalary: "₹10 - ₹25 LPA / $115k - $165k",
    targetRoles: ["AI Engineer", "Machine Learning Engineer", "Generative AI Developer"],
    skills: ["Deep Learning", "PyTorch", "Chatbots & LLMs", "Prompt Engineering", "Cloud AI"],
    tools: ["Python", "PyTorch", "LangChain", "Hugging Face", "Docker", "FastAPI"],
    modules: [
      {
        number: "01",
        title: "Deep Learning & Neural Networks",
        duration: "Week 1 - 4",
        topics: [
          "How artificial neural networks work in simple terms",
          "Building image recognition models with PyTorch",
        ],
      },
      {
        number: "02",
        title: "Generative AI & AI Chatbots",
        duration: "Week 5 - 8",
        topics: [
          "How Large Language Models (LLMs) like ChatGPT work",
          "Building custom AI chatbots that can read your PDFs and answer questions",
        ],
      },
      {
        number: "03",
        title: "Making AI Apps Ready for Users",
        duration: "Week 9 - 11",
        topics: [
          "Connecting AI models to web apps using FastAPI",
          "Testing and improving model response quality",
        ],
      },
      {
        number: "04",
        title: "Cloud Deployment & Interview Prep",
        duration: "Week 12 - 14",
        topics: [
          "Deploying your AI web app on cloud servers",
          "Portfolio review, resume tailoring, and mock interviews",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "AI Document Search Assistant",
        desc: "Build an AI chatbot that answers questions directly from user-uploaded PDF documents.",
        tools: ["Python", "PyTorch", "LangChain", "FastAPI"],
      },
    ],
    prerequisites: "Familiarity with basic Python programming is helpful.",
    careerOutcomes: [
      "Build and deploy Generative AI and chatbot applications",
      "Understand neural networks and deep learning models",
      "Pass AI/ML engineering interviews with confidence",
    ],
    faqs: [
      {
        question: "Does this course cover ChatGPT and Generative AI?",
        answer:
          "Yes! A major portion of the course is dedicated to Generative AI, LangChain, and custom chatbots.",
      },
    ],
  },

  "java-developer": {
    slug: "java-developer",
    title: "Java Full-Stack Developer Course",
    badge: "Most Job Openings",
    tagline: "Learn Java & Spring Boot to build large enterprise applications.",
    icon: "Coffee",
    heroImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Java is used by almost every big bank and IT multinational company. Learn Core Java, Spring Boot, databases, and REST APIs to get hired as a Java Developer.",
    duration: "10 Weeks",
    format: "Live Coding Cohort + Daily Labs",
    level: "Beginner to Intermediate",
    averageSalary: "₹6.5 - ₹16 LPA / $85k - $125k",
    targetRoles: ["Java Developer", "Backend Engineer", "Software Engineer", "Java Full Stack Developer"],
    skills: ["Core Java", "Spring Boot", "REST APIs", "SQL Databases", "Git & GitHub", "Web Services"],
    tools: ["Java", "Spring Boot", "PostgreSQL", "IntelliJ IDEA", "Postman", "Git"],
    modules: [
      {
        number: "01",
        title: "Core Java & Object-Oriented Programming",
        duration: "Week 1 - 3",
        topics: [
          "Java basics, variables, loops, methods, and arrays",
          "Classes, Objects, Inheritance, and Polymorphism explained simply",
          "Collections Framework (List, Set, Map) and Exception Handling",
        ],
      },
      {
        number: "02",
        title: "Spring Boot & Building Web APIs",
        duration: "Week 4 - 6",
        topics: [
          "What is Spring Boot and how to create web backend projects",
          "Creating REST APIs that send and receive data",
          "Connecting Java with databases using Spring Data JPA",
        ],
      },
      {
        number: "03",
        title: "Security & Database Connections",
        duration: "Week 7 - 9",
        topics: [
          "User login and authentication with Spring Security & JWT",
          "Writing clean database queries and error handling",
        ],
      },
      {
        number: "04",
        title: "Real Project & Interview Prep",
        duration: "Week 10",
        topics: [
          "Building a complete online store backend with Java",
          "Top Java interview questions and coding practice rounds",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Online Shopping Store Backend System",
        desc: "Build user login, shopping cart, product catalog, and payment APIs using Spring Boot and SQL.",
        tools: ["Java", "Spring Boot", "PostgreSQL", "Postman"],
      },
    ],
    prerequisites: "Basic interest in computer programming. No prior Java knowledge required.",
    careerOutcomes: [
      "Build secure backend web applications in Spring Boot",
      "Connect and query relational databases in Java",
      "Clear Java Developer coding tests and technical interview rounds",
    ],
    faqs: [
      {
        question: "Is Java still in high demand?",
        answer:
          "Yes! Big companies like TCS, Infosys, Wipro, and global banks hire thousands of Java developers every month.",
      },
    ],
  },

  "python-developer": {
    slug: "python-developer",
    title: "Python Web Developer Course",
    badge: "Easiest Language to Learn",
    tagline: "Learn Python from scratch to build modern websites and APIs.",
    icon: "Code2",
    heroImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Python is easy to read, write, and understand. Learn Python fundamentals, Django, FastAPI, and database connectivity to build fast web backends and start your IT career.",
    duration: "10 Weeks",
    format: "Live Online + Practice Projects",
    level: "Beginner Friendly",
    averageSalary: "₹6 - ₹15 LPA / $80k - $120k",
    targetRoles: ["Python Developer", "Backend Developer", "Django Developer", "Software Engineer"],
    skills: ["Python Basics", "FastAPI & Django", "Databases (SQL)", "REST APIs", "Automation"],
    tools: ["Python", "FastAPI", "Django", "PostgreSQL", "VS Code", "Postman"],
    modules: [
      {
        number: "01",
        title: "Python Fundamentals & Logic Building",
        duration: "Week 1 - 3",
        topics: [
          "Python syntax, variables, lists, dictionaries, and functions",
          "Object-Oriented Programming (OOP) in simple terms",
          "Working with files, JSON data, and fixing common bugs",
        ],
      },
      {
        number: "02",
        title: "Building Fast APIs with FastAPI",
        duration: "Week 4 - 6",
        topics: [
          "Creating lightning-fast web backend APIs with FastAPI",
          "Connecting Python to PostgreSQL databases",
          "User authentication and login security",
        ],
      },
      {
        number: "03",
        title: "Django Web Framework",
        duration: "Week 7 - 8",
        topics: [
          "Building complete web applications with Django",
          "Creating admin panels, forms, and database models",
        ],
      },
      {
        number: "04",
        title: "Capstone Project & Interview Readiness",
        duration: "Week 9 - 10",
        topics: [
          "Deploying your Python web app online for free",
          "Common Python interview questions, coding tests, and resume tips",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Complete Social Media / Blog Web API",
        desc: "Build user registration, posting, liking, and commenting features using Python, FastAPI, and SQL.",
        tools: ["Python", "FastAPI", "PostgreSQL", "VS Code"],
      },
    ],
    prerequisites: "Zero coding experience needed. Ideal for freshers and career switchers.",
    careerOutcomes: [
      "Write clean, readable Python code and automate tasks",
      "Build web backend APIs with FastAPI and Django",
      "Crack Python developer job interviews easily",
    ],
    faqs: [
      {
        question: "Why should I learn Python?",
        answer:
          "Python has the simplest English-like syntax of any programming language, making it the most beginner-friendly choice to enter IT.",
      },
    ],
  },

  "software-developer": {
    slug: "software-developer",
    title: "Full-Stack Web Developer Bootcamp",
    badge: "Build Complete Websites",
    tagline: "Learn React, Node.js, and Databases to build complete web products.",
    icon: "Laptop",
    heroImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "Learn to build full websites from scratch — from what users see on their screens (HTML, CSS, React) to the database and server behind it (Node.js, Express, SQL).",
    duration: "12 Weeks",
    format: "Live Interactive Bootcamp + Labs",
    level: "Beginner to Intermediate",
    averageSalary: "₹7 - ₹18 LPA / $90k - $135k",
    targetRoles: ["Full Stack Developer", "Frontend Developer", "Backend Developer", "React Engineer"],
    skills: ["HTML / CSS", "JavaScript", "React JS", "Node JS", "Databases", "Git & GitHub"],
    tools: ["React", "Node.js", "JavaScript", "Tailwind CSS", "PostgreSQL", "VS Code", "Git"],
    modules: [
      {
        number: "01",
        title: "Frontend Web Design (HTML, CSS, JavaScript)",
        duration: "Week 1 - 4",
        topics: [
          "Building modern responsive web pages with HTML5 and Tailwind CSS",
          "JavaScript programming basics: Variables, Functions, Events, and DOM",
          "Working with modern React JS components and state",
        ],
      },
      {
        number: "02",
        title: "Backend Servers (Node.js, Express, SQL)",
        duration: "Week 5 - 8",
        topics: [
          "Creating web servers and REST APIs with Node.js and Express",
          "Storing user data in PostgreSQL and MongoDB databases",
          "User login, passwords, and security",
        ],
      },
      {
        number: "03",
        title: "Connecting Frontend with Backend",
        duration: "Week 9 - 10",
        topics: [
          "Fetching data from APIs and displaying it dynamically in React",
          "Building payment buttons, user dashboards, and search filters",
        ],
      },
      {
        number: "04",
        title: "Live Project & Career Launch",
        duration: "Week 11 - 12",
        topics: [
          "Deploying your full website online on Vercel / Netlify",
          "Technical coding test practice, portfolio review, and mock interviews",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Full-Stack Task & Project Management App",
        desc: "Build a complete Trello-style web app with login, drag-and-drop boards, and team collaboration.",
        tools: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
      },
    ],
    prerequisites: "Enthusiasm to build websites. No prior coding knowledge needed.",
    careerOutcomes: [
      "Build complete, responsive websites and web applications",
      "Create web backend APIs and database connections",
      "Clear Full-Stack developer technical interviews",
    ],
    faqs: [
      {
        question: "Will I get a portfolio to show employers?",
        answer:
          "Yes! You will build 3 complete full-stack web applications and host them live on GitHub to show hiring managers.",
      },
    ],
  },

  "project-manager": {
    slug: "project-manager",
    title: "IT Project Manager & Scrum Master Course",
    badge: "Leadership & Management",
    tagline: "Learn how to manage software teams and deliver projects on time.",
    icon: "ClipboardList",
    heroImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1000&auto=format&fit=crop&q=80",
    heroDescription:
      "A Project Manager organizes work, helps developers remove blockers, and keeps the client updated. This leadership role is ideal for experienced professionals or non-tech graduates wanting to lead teams.",
    duration: "8 Weeks",
    format: "Live Interactive Masterclasses",
    level: "All Experience Levels",
    averageSalary: "₹9 - ₹20 LPA / $90k - $140k",
    targetRoles: ["IT Project Manager", "Scrum Master", "Project Coordinator", "Agile Coach"],
    skills: ["Agile & Scrum", "Sprint Planning", "JIRA Tool", "Team Leadership", "Budgeting", "Communication"],
    tools: ["JIRA", "Confluence", "MS Project", "Trello", "Slack", "Excel"],
    modules: [
      {
        number: "01",
        title: "Basics of IT Project Management",
        duration: "Week 1 - 2",
        topics: [
          "Role of a Project Manager and Scrum Master in tech companies",
          "Planning project goals, timelines, and team responsibilities",
        ],
      },
      {
        number: "02",
        title: "Agile & Scrum Execution in Practice",
        duration: "Week 3 - 4",
        topics: [
          "Running daily standups, sprint planning, and review meetings",
          "Using JIRA tool to assign tasks and track team velocity",
        ],
      },
      {
        number: "03",
        title: "Risk Management & Client Communication",
        duration: "Week 5 - 6",
        topics: [
          "Handling project delays and resolving team blockers",
          "Clear status reporting to senior leadership and clients",
        ],
      },
      {
        number: "04",
        title: "Certification Prep & Interview Coaching",
        duration: "Week 7 - 8",
        topics: [
          "Practice drills for Scrum Master (CSM) and PMP certification questions",
          "1-on-1 mock interviews and resume polish for management roles",
        ],
      },
    ],
    capstoneProjects: [
      {
        title: "Complete Software Release Project Plan",
        desc: "Create an entire project plan, timeline, sprint backlog, and risk plan in JIRA for a mobile app launch.",
        tools: ["JIRA", "Confluence", "Excel"],
      },
    ],
    prerequisites: "Good communication and organization skills. Any degree is welcome.",
    careerOutcomes: [
      "Manage software sprints and project timelines smoothly in JIRA",
      "Lead Scrum meetings and help team members stay on track",
      "Clear IT Project Manager and Scrum Master interviews",
    ],
    faqs: [
      {
        question: "Is this course helpful for Scrum Master certification?",
        answer:
          "Yes! The curriculum prepares you for standard Scrum Master and Agile project management roles and certifications.",
      },
    ],
  },
};
