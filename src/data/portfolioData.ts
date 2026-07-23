import { UserProfile, Skill, Project, Experience } from '../types';

export const USER_PROFILE: UserProfile = {
  name: "Sachindra Raut",
  title: "Full-Stack Web Developer & Interactive UI Craftsman",
  tagline: "Building high-performance web apps with PHP, Python, Java, SQL, & modern interactive UI designs.",
  bio: "I am a dedicated Full Stack Web Developer passionate about engineering robust back-end systems and crafting intuitive, responsive user experiences. With expertise in HTML, CSS, JavaScript, PHP, Python, Java, and relational SQL databases, I bridge the gap between elegant design and high-performance server architecture.",
  location: "Nepal (Available for Global Remote Work)",
  email: "rautsachindra69@gmail.com",
  photoUrl: "https://scontent.fjkr1-1.fna.fbcdn.net/v/t39.30808-6/753170041_122235590018049023_8748823105802302941_n.jpg?stp=dst-jpg_tt6&cstp=mx1086x1448&ctp=p526x296&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_ohc=3YVvmxUbEYIQ7kNvwGZ197p&_nc_oc=AdoGS7aYHKZoFSfBPL6aQGmaT-HCuFcZCtseixhymEKy9ONpDmHQlU4pMDf16bmASgA&_nc_zt=23&_nc_ht=scontent.fjkr1-1.fna&_nc_gid=sl9gEwtr5VIf25UzxpyYyw&_nc_ss=7b2a8&oh=00_AQBe_d2bKCWE8KftBjjUvbRVrd4vGxt1oylYJiCjeV09zA&oe=6A66CF81",
  socials: {
    email: "rautsachindra69@gmail.com",
    github: "https://github.com/sachindraraut",
    linkedin: "https://linkedin.com/in/sachindraraut",
    facebook: "https://facebook.com/sachindra.raut",
    instagram: "https://instagram.com/sachindra_raut",
    twitter: "https://twitter.com/sachindra_raut"
  },
  stats: [
    { label: "Core Web Techs", value: "6+", icon: "Code2" },
    { label: "Projects Completed", value: "18+", icon: "FolderCheck" },
    { label: "UI Satisfaction", value: "100%", icon: "Sparkles" },
    { label: "Uptime & Efficiency", value: "99.9%", icon: "Zap" }
  ]
};

export const SKILLS_LIST: Skill[] = [
  {
    name: "HTML5 & Semantic Web",
    category: "Languages",
    icon: "FileCode",
    proficiency: 98,
    description: "Structuring clean, SEO-friendly, accessible markup for optimal performance across device ecosystems.",
    highlights: ["Semantic HTML5 Layouts", "WAI-ARIA Accessibility", "SEO Best Practices"],
    color: "from-orange-500 to-amber-500"
  },
  {
    name: "CSS3 & Modern Layouts",
    category: "Frontend & UI",
    icon: "Palette",
    proficiency: 95,
    description: "Designing responsive flexbox & grid layouts, CSS animations, custom design systems, and Tailwind CSS.",
    highlights: ["Tailwind CSS & Utility-First", "Flexbox & CSS Grid Mastery", "Custom Animations & Glassmorphism"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "PHP Development",
    category: "Backend & DB",
    icon: "Server",
    proficiency: 92,
    description: "Developing custom server-side scripts, REST APIs, session management, and MVC backend architectures.",
    highlights: ["PHP MVC Frameworks & OOP", "Secure Authentication & Sessions", "RESTful API Development"],
    color: "from-purple-500 to-indigo-500"
  },
  {
    name: "SQL & Databases",
    category: "Backend & DB",
    icon: "Database",
    proficiency: 92,
    description: "Architecting relational database schemas, writing complex JOIN queries, indexes, and stored procedures.",
    highlights: ["MySQL & PostgreSQL Schemas", "Query Optimization & Indexing", "ACID Transactions & Security"],
    color: "from-cyan-500 to-teal-500"
  },
  {
    name: "Python Engineering",
    category: "Languages",
    icon: "Terminal",
    proficiency: 90,
    description: "Building automated data processing scripts, web backends with Flask/Django, and algorithmic logic.",
    highlights: ["Web Scraping & Data Processing", "Backend APIs (Flask/FastAPI)", "Automation & Scripting"],
    color: "from-emerald-500 to-green-500"
  },
  {
    name: "Java Software Engineering",
    category: "Languages",
    icon: "Cpu",
    proficiency: 88,
    description: "Object-oriented software development, robust data structures, multithreading, and server backend logic.",
    highlights: ["Object-Oriented Programming (OOP)", "Design Patterns & Architectures", "Core Java Data Structures"],
    color: "from-red-500 to-orange-500"
  },
  {
    name: "Interactive UI & JS",
    category: "Frontend & UI",
    icon: "Sparkles",
    proficiency: 94,
    description: "Crafting reactive client-side interfaces, dynamic DOM manipulations, micro-interactions, and state management.",
    highlights: ["Modern JavaScript ES6+", "React & Component Design", "Interactive Framer Motion Effects"],
    color: "from-yellow-500 to-amber-500"
  },
  {
    name: "Responsive & Mobile UX",
    category: "Tools & Methods",
    icon: "Smartphone",
    proficiency: 96,
    description: "Optimizing viewport scaling, touch targets, break-points, and layout fluidity for smartphones and tablets.",
    highlights: ["Mobile-First Fluid Layouts", "Touch Gesture Friendliness", "Cross-Browser Compatibility"],
    color: "from-pink-500 to-rose-500"
  }
];

export const PROJECTS_LIST: Project[] = [
  {
    id: "omni-portal",
    title: "OmniDesk Enterprise Portal",
    category: "Full Stack",
    shortDescription: "A full-stack business management application built with PHP, MySQL, HTML5, CSS3, and JavaScript.",
    fullDescription: "OmniDesk is a robust full-stack enterprise portal featuring multi-role user access control, dynamic inventory tracking, realtime reporting dashboards, and secure session state handling. Designed for maximum responsiveness across desktop and mobile browsers.",
    problemSolved: "Replaced fragmented offline spreadsheet tracking with a unified web portal featuring atomic SQL transactions and instant live updates.",
    keyFeatures: [
      "Role-based access control (Admin, Manager, Staff)",
      "Dynamic PHP backend with optimized SQL query filters",
      "Interactive data charts and exportable PDF reports",
      "Sleek mobile-responsive glassmorphism layout"
    ],
    techStack: ["PHP", "SQL / MySQL", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/omnidesk-portal",
    liveUrl: "https://omnidesk-demo.example.com",
    featured: true,
    codeSnippet: {
      language: "php",
      code: `<?php
// Secure PDO Database Query & Session Check
session_start();
require_once 'config/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(["error" => "Unauthorized access"]);
    exit;
}

$stmt = $pdo->prepare("SELECT p.id, p.name, c.category_name, p.stock_qty 
                       FROM products p 
                       JOIN categories c ON p.category_id = c.id 
                       WHERE p.stock_qty < :threshold");
$stmt->execute(['threshold' => 10]);
$alerts = $stmt->fetchAll(PDO::FETCH_ASSOC);

header('Content-Type: application/json');
echo json_encode($alerts);
?>`
    }
  },
  {
    id: "pydata-scraper-analytics",
    title: "PyData Automated Scraping & Analytics Engine",
    category: "Python & Java",
    shortDescription: "Automated web data extraction and real-time visualization platform built with Python, Flask, and SQL.",
    fullDescription: "An intelligent web scraping and analytics pipeline that extracts live market metrics, parses unstructured HTML content, cleans incoming data, and persists records into an optimized SQL database with RESTful query endpoints.",
    problemSolved: "Eliminated manual daily market research by capturing and processing 5,000+ data points automatically every hour.",
    keyFeatures: [
      "Asynchronous Python web scraper with error retry loops",
      "Relational SQL schema for time-series trend analysis",
      "Flask REST API serving interactive front-end charts",
      "Configurable email/webhook alert triggers"
    ],
    techStack: ["Python", "Flask", "SQL", "BeautifulSoup", "HTML5/CSS3", "Chart.js"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/pydata-analytics",
    featured: true,
    codeSnippet: {
      language: "python",
      code: `import requests
from bs4 import BeautifulSoup
import sqlite3

def fetch_and_store_metrics():
    url = "https://api.example.com/market-summary"
    response = requests.get(url, timeout=10)
    data = response.json()
    
    conn = sqlite3.connect('analytics.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO daily_metrics (metric_name, val, timestamp)
        VALUES (?, ?, DATETIME('now'))
    ''', (data['name'], data['price']))
    
    conn.commit()
    conn.close()
    print("Successfully ingested Python telemetry payload!")`
    }
  },
  {
    id: "java-task-engine",
    title: "Java Spring High-Throughput Task Scheduler",
    category: "Python & Java",
    shortDescription: "Object-oriented Java system for async job execution, logging, and relational database persistence.",
    fullDescription: "A multi-threaded task management microservice written in Java. Handles scheduled queue execution, worker thread pools, transaction isolation, and database connection pooling using SQL.",
    problemSolved: "Provided reliable zero-drop task processing for background notification dispatches and report compilation.",
    keyFeatures: [
      "Multithreaded ExecutorService thread pool management",
      "Robust Java OOP principles and error handling patterns",
      "Relational SQL schema migration and connection pooling",
      "Clean interactive web monitor dashboard"
    ],
    techStack: ["Java", "Spring Boot", "SQL", "HTML5", "CSS3", "JavaScript"],
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/java-task-processor",
    featured: true,
    codeSnippet: {
      language: "java",
      code: `public class TaskProcessorService {
    private final ExecutorService executor = Executors.newFixedThreadPool(10);
    private final TaskRepository taskRepository;

    public TaskProcessorService(TaskRepository repo) {
        this.taskRepository = repo;
    }

    public void queueTask(TaskPayload payload) {
        executor.submit(() -> {
            System.out.println("Processing Java Task: " + payload.getTaskName());
            payload.setStatus("COMPLETED");
            taskRepository.saveStatus(payload.getId(), "COMPLETED");
        });
    }
}`
    }
  },
  {
    id: "nova-ui-studio",
    title: "Nova Interactive Design System & UI Studio",
    category: "Frontend & UI",
    shortDescription: "A sleek, responsive component showcase featuring smooth animations, dark mode, and accessibility.",
    fullDescription: "An interactive UI design system and component playground built to demonstrate modern micro-interactions, responsive flex layouts, CSS variables, dark mode styling, and smooth motion effects.",
    problemSolved: "Accelerated UI development cycles with modular, accessible visual components with zero external CSS framework dependencies.",
    keyFeatures: [
      "Custom dark/light mode CSS design token architecture",
      "Fluid typography and mobile touch-friendly controls",
      "60 FPS smooth entrance and scroll animations",
      "Interactive component preview modal windows"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript ES6+", "Tailwind CSS", "Motion"],
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/nova-ui-system",
    liveUrl: "https://nova-ui.example.com",
    featured: true,
    codeSnippet: {
      language: "javascript",
      code: `// Custom Smooth Intersection Observer & Theme Switcher
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-fade-in-up');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));`
    }
  },
  {
    id: "ecom-php-store",
    title: "Aura E-Commerce Engine & SQL Inventory",
    category: "PHP & SQL",
    shortDescription: "E-Commerce platform with interactive cart, category filters, and PHP/SQL transactional database.",
    fullDescription: "A feature-packed full stack e-commerce web application with customer session handling, product search, order checkout validation, dynamic pricing calculation, and an admin management dashboard.",
    problemSolved: "Delivered a fast lightweight shopping experience with sub-50ms page renders and zero bloated dependencies.",
    keyFeatures: [
      "Interactive cart updates without page reload",
      "Parameterized SQL statements preventing injection attacks",
      "Responsive photo carousel & product gallery",
      "Order status tracking & customer email alerts"
    ],
    techStack: ["PHP", "SQL / MySQL", "HTML5", "CSS3", "JavaScript"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0a670f4a4591?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/php-ecom-engine",
    featured: false,
    codeSnippet: {
      language: "sql",
      code: `-- Relational Order Processing SQL Query
SELECT 
    o.id AS order_id,
    u.full_name,
    u.email,
    SUM(oi.quantity * oi.unit_price) AS total_amount,
    o.status,
    o.created_at
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN order_items oi ON o.id = oi.order_id
WHERE o.status = 'PENDING'
GROUP BY o.id, u.full_name, u.email
ORDER BY o.created_at DESC;`
    }
  },
  {
    id: "sql-schema-visualizer",
    title: "Smart SQL Schema & Query Playground",
    category: "PHP & SQL",
    shortDescription: "Interactive web utility for writing, testing, and optimizing SQL queries with visual schema tables.",
    fullDescription: "An interactive full stack utility for developers to explore database schemas, execute test SQL queries, view execution timelines, and generate sample database seeds.",
    problemSolved: "Simplifies debugging complex SQL JOINs and index strategies through live visual output tables.",
    keyFeatures: [
      "Live SQL query editor with syntax highlighting",
      "Interactive database table relationship visualizer",
      "Export query results to JSON or CSV format",
      "Mobile-friendly dark theme optimized for coding on the go"
    ],
    techStack: ["PHP", "SQL", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/sachindraraut/sql-query-studio",
    featured: false,
    codeSnippet: {
      language: "sql",
      code: `-- Optimized Index & Compound Query Example
CREATE INDEX idx_user_status ON users(status, created_at);

EXPLAIN ANALYZE 
SELECT username, email, last_login 
FROM users 
WHERE status = 'ACTIVE' 
AND created_at >= '2026-01-01';`
    }
  }
];

export const WORK_EXPERIENCE: Experience[] = [
  {
    period: "2024 - Present",
    role: "Full-Stack Web Developer",
    company: "Freelance & Independent Client Projects",
    description: "Architecting end-to-end web applications for clients globally. Specializing in PHP backends, SQL relational database optimization, responsive HTML/CSS designs, and interactive JavaScript interfaces.",
    skills: ["PHP", "SQL", "HTML5", "CSS3", "Python", "Java", "UI/UX Design"]
  },
  {
    period: "2023 - 2024",
    role: "Web Application Developer",
    company: "Tech Solutions Studio",
    description: "Developed and maintained corporate web portals, integrated custom REST APIs, built automated Python scripts for data ingestion, and refactored legacy codebases to responsive modern standards.",
    skills: ["PHP", "MySQL", "JavaScript", "Python", "Bootstrap/Tailwind", "Git"]
  },
  {
    period: "2022 - 2023",
    role: "Junior Software & Database Developer",
    company: "Core Byte Systems",
    description: "Constructed relational database schemas, crafted complex SQL join queries, implemented user authentication systems in Java and PHP, and designed pixel-perfect responsive front-end templates.",
    skills: ["Java", "SQL", "HTML/CSS", "PHP", "Database Management"]
  }
];

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: `Available Commands:
  - whoami     : Learn about Sachindra Raut
  - skills     : List core engineering skills & proficiency
  - projects   : View highlighted web development projects
  - contact    : Display email and social profile handles
  - stack      : View technical stack summary
  - clear      : Clear the terminal console`,
  whoami: `Sachindra Raut - Full Stack Web Developer
Specialization: Full-Stack Web Development, PHP, Python, Java, SQL, and Interactive UI Design.
Location: Nepal (Open for Global Opportunities)
Email: rautsachindra69@gmail.com`,
  skills: `Primary Skills & Expertise:
  [HTML5 & CSS3]  : 98% - Semantic markup, Responsive CSS, Tailwind
  [PHP & MySQL]   : 92% - Server backend, REST APIs, PDO, Relational DBs
  [SQL Databases] : 92% - Schema design, JOIN optimizations, Indexes
  [Python]        : 90% - Automation scripts, Web scrapers, Flask
  [Java]          : 88% - Object-Oriented software, Data structures
  [Interactive UI]: 94% - React, ES6+, Micro-interactions, Motion`,
  projects: `Top Featured Projects:
  1. OmniDesk Enterprise Portal (PHP, SQL, HTML, CSS)
  2. PyData Automated Analytics Pipeline (Python, Flask, SQL)
  3. Java Task & Workflow Scheduler (Java, Spring, MySQL)
  4. Nova UI Interactive Design Studio (HTML, CSS, JS, Motion)`,
  contact: `Contact Details:
  Email    : rautsachindra69@gmail.com
  GitHub   : https://github.com/sachindraraut
  LinkedIn : https://linkedin.com/in/sachindraraut
  Facebook : https://facebook.com/sachindra.raut
  Instagram: https://instagram.com/sachindra_raut
  Twitter  : https://twitter.com/sachindra_raut`,
  stack: `Full Stack Architecture:
  Frontend : HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), React, Framer Motion
  Backend  : PHP, Python (Flask/Django), Java (Spring/Core)
  Database : SQL (MySQL, PostgreSQL, SQLite)`
};
