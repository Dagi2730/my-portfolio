import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ---------------------------------------------------------------------
// IMPORTANT: these files live in /public/assets, NOT /src/assets.
// Anything in /public is copied as-is at build time and served as a
// plain static file — Rollup never has to "resolve" it as a module, so
// filenames with spaces and case differences between Windows/Linux
// can't break the build the way they can with a JS import.
//
// Move your headshot + PDFs to: public/assets/
// (create the "assets" folder inside "public" if it doesn't exist yet)
//
// If any filename below doesn't match what's actually in that folder,
// update the string — but the file itself never needs to be renamed.
// ---------------------------------------------------------------------
const headshot = '/assets/Dagmawit_Headshot.jpg';
const kifiyaCert = '/assets/Dagmawit Andargachew.pdf';
const googleAICert = 'https://coursera.org/verify/L814U2LW1T48'; // external verify link, not a local file
const udacityCert = '/assets/Udacity.pdf';
const vaTrainingCert = '/assets/virtualA edu.pdf';
const dataEntryCert = '/assets/DA certificate.pdf';

const resumeEngineering = '/assets/Dagmawit_Andargachew_AI_AI.pdf';
const resumeVA = '/assets/Dagmawit_Andargachew_CV_Full_Page.pdf';
const resumeGeneral = '/assets/Dagmawit_Andargachew_VA .pdf';

// ---------------------------------------------------------------------
// NOTE ON TYPOGRAPHY
// This design pairs "Space Grotesk" (headings — technical, a little
// architectural, fits an AI/software profile) with "Inter" (body — quiet
// and legible). Add these two lines to the <head> of index.html:
//
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
// <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
//
// Then set these Tailwind font families in tailwind.config.js:
// fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], sans: ['Inter', 'sans-serif'] }
// ---------------------------------------------------------------------

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

// Project category → icon + gradient + a light abstract motif so headers
// don't all read as identical gradient blocks. Swap any of these for a
// real screenshot later by replacing <ProjectHeader .../> with an
// <img src={yourScreenshot} loading="lazy" .../> — no other changes needed.
const categoryStyle = {
  "AI & Healthcare": { gradient: "from-[#1B2A4A] to-[#0f4c4c]", icon: "heart", motif: "pulse" },
  "AI & NLP": { gradient: "from-[#1B2A4A] to-[#2C3E63]", icon: "chat", motif: "waves" },
  "Machine Learning": { gradient: "from-[#1B2A4A] to-[#4a2c1b]", icon: "shield", motif: "grid" },
  "Full Stack": { gradient: "from-[#1B2A4A] to-[#3d2c63]", icon: "globe", motif: "orbit" },
  "E-Commerce": { gradient: "from-[#1B2A4A] to-[#63432c]", icon: "cart", motif: "dots" },
  "Data Automation": { gradient: "from-[#1B2A4A] to-[#2c4a63]", icon: "sheet", motif: "rows" },
};

const icons = {
  heart: <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 5 6 5c2 0 3.5 1.2 4 2.5C10.5 6.2 12 5 14 5c3.5 0 5.5 3.5 3.5 7.5C19 16.65 12 21 12 21z" />,
  chat: <path d="M4 4h16v12H7l-3 3V4z" />,
  shield: <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9z" /></>,
  cart: <path d="M3 4h2l2.4 12.4A2 2 0 0 0 9.36 18H18a2 2 0 0 0 1.96-1.6L21 8H6" />,
  sheet: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M4 9h16M4 14h16M9 3v18" /></>,
};

// Faint background motif per category — purely decorative, adds texture
// so the six project headers aren't visually interchangeable.
function Motif({ type }) {
  switch (type) {
    case "pulse":
      return <path d="M0 60 H40 L55 20 L75 100 L95 60 H160" stroke="white" strokeWidth="2" fill="none" opacity="0.12" />;
    case "waves":
      return <path d="M0 50 Q20 20 40 50 T80 50 T120 50 T160 50" stroke="white" strokeWidth="2" fill="none" opacity="0.12" />;
    case "grid":
      return <g opacity="0.1" stroke="white" strokeWidth="1"><path d="M0 30h160M0 60h160M0 90h160M30 0v120M60 0v120M90 0v120M120 0v120" /></g>;
    case "orbit":
      return <g opacity="0.14" stroke="white" strokeWidth="1.5" fill="none"><ellipse cx="80" cy="60" rx="70" ry="22" /><ellipse cx="80" cy="60" rx="70" ry="22" transform="rotate(60 80 60)" /><ellipse cx="80" cy="60" rx="70" ry="22" transform="rotate(120 80 60)" /></g>;
    case "dots":
      return <g opacity="0.14" fill="white">{Array.from({ length: 24 }).map((_, i) => (<circle key={i} cx={10 + (i % 8) * 20} cy={20 + Math.floor(i / 8) * 30} r="2.2" />))}</g>;
    case "rows":
      return <g opacity="0.12" stroke="white" strokeWidth="1.5"><path d="M10 30h140M10 50h140M10 70h140M10 90h140" /></g>;
    default:
      return null;
  }
}

// Section eyebrow label with a small accent dash — used above every
// section heading (e.g. "— About").
function Eyebrow({ children }) {
  return (
    <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase inline-flex items-center gap-2 font-display">
      <span className="inline-block w-4 h-[1.5px] bg-[#C9932B]"></span>
      {children}
    </span>
  );
}

function ProjectHeader({ category }) {
  const style = categoryStyle[category] || categoryStyle["Full Stack"];
  return (
    <div className={`h-48 overflow-hidden relative bg-gradient-to-br ${style.gradient} flex items-center justify-center`}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 120" preserveAspectRatio="none">
        <Motif type={style.motif} />
      </svg>
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#C9932B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="relative opacity-90 group-hover:scale-110 transition duration-500">
        {icons[style.icon]}
      </svg>
    </div>
  );
}

// Simple certificate icon — replaces the broken <img src="...pdf"> thumbnails.
// PDFs can't render inside <img> tags, so a consistent icon + "View" link
// is the clean, correct way to represent them.
function CertIcon({ darkMode }) {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="2" width="18" height="20" rx="2" stroke={darkMode ? '#C9932B' : '#1B2A4A'} strokeWidth="1.5" />
      <path d="M7 7h10M7 11h10M7 15h6" stroke={darkMode ? '#C9932B' : '#1B2A4A'} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="17" r="4" fill={darkMode ? '#C9932B' : '#1B2A4A'} />
      <path d="M15.5 17l1 1 2-2" stroke={darkMode ? '#1a1a1a' : '#FAF8F4'} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Small chevron used on the resume dropdown trigger.
function Chevron({ open }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// Social icon set — reused in both the contact section and the footer.
function SocialLinks({ className = "", darkMode }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={`hover:text-[#C9932B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>GitHub</a>
      <a href="https://www.linkedin.com/in/dagmawit-andargachew/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={`hover:text-[#C9932B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>LinkedIn</a>
      <a href="mailto:dagmawitandargachew@gmail.com" aria-label="Send email" className={`hover:text-[#C9932B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>Email</a>
    </div>
  );
}

const resumes = [
  { label: "Software Engineering", href: resumeEngineering },
  { label: "Virtual Assistant / Ops", href: resumeVA },
  { label: "General", href: resumeGeneral },
];
// resumeEngineering -> Dagmawit_Andargachew_AI_AI.pdf
// resumeVA          -> Dagmawit_Andargachew_CV_Full_Page.pdf (lists Effortless Help LLC as current, matching the site timeline)
// resumeGeneral      -> Dagmawit_Andargachew_VA .pdf

const stats = [
  { value: "10+", label: "Shipped projects" },
  { value: "3", label: "Concurrent roles, 2025" },
  { value: "5+", label: "Certifications" },
  { value: "2027", label: "Expected graduation" },
];

// Proficiency is intentionally coarse (1–4 dots) rather than a fake
// precise percentage — it communicates relative depth without overstating it.
const skillGroups = [
  {
    title: "AI & Data Science",
    items: [
      { name: "Python, PyTorch & Scikit-learn", level: 4 },
      { name: "LangChain & RAG Pipelines", level: 3 },
      { name: "Vector Databases (FAISS)", level: 3 },
      { name: "SQL & Data Pipelines", level: 3 },
    ],
  },
  {
    title: "Full-Stack Development",
    items: [
      { name: "React & Next.js", level: 4 },
      { name: "Vue.js & Inertia.js", level: 3 },
      { name: "FastAPI & Node.js", level: 3 },
      { name: "Tailwind CSS & UI Design", level: 4 },
    ],
  },
  {
    title: "Professional Operations",
    items: [
      { name: "Google Workspace Administration", level: 4 },
      { name: "Workflow Automation & Tooling", level: 3 },
      { name: "Data Entry & Accuracy Verification", level: 4 },
      { name: "Executive Support & Coordination", level: 4 },
    ],
  },
  {
    title: "Tools & Infrastructure",
    items: [
      { name: "Git & GitHub Version Control", level: 4 },
      { name: "Docker & API Testing (Postman)", level: 3 },
      { name: "cPanel Web Hosting Management", level: 3 },
      { name: "VS Code & Linux Workflows", level: 4 },
    ],
  },
  {
    title: "Leadership & Coordination",
    items: [
      { name: "Senior Secretary, 2,000-student community", level: 4 },
      { name: "Technical Coordinator & Youth Lead, ASTU", level: 4 },
      { name: "Cold-outreach campaign management", level: 3 },
      { name: "Parallel multi-client coordination", level: 4 },
    ],
  },
  {
    title: "Spreadsheet & Analytics",
    items: [
      { name: "Advanced Google Sheets & Excel", level: 4 },
      { name: "Streamlit Dashboard Development", level: 3 },
      { name: "Pivot Tables & Automated Trackers", level: 4 },
      { name: "Technical Workflow Documentation", level: 3 },
    ],
  },
];

function ProficiencyDots({ level, darkMode }) {
  return (
    <span className="inline-flex gap-1 ml-2 align-middle" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${i < level ? 'bg-[#C9932B]' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
        />
      ))}
    </span>
  );
}

const certifications = [
  {
    title: "Kifiya AI Mastery Training",
    issuer: "10 Academy × Kifiya Financial Technology × Mastercard Foundation",
    date: "September 2025",
    description: "3-month intensive project-based training covering machine learning engineering, data engineering, and financial analysis for the fintech sector.",
    href: kifiyaCert,
    linkLabel: "View Certificate",
  },
  {
    title: "AI Fundamentals",
    issuer: "Google, via Coursera",
    date: "July 2026",
    description: "Authorized online course by Google covering foundational artificial intelligence concepts and applications.",
    href: "https://coursera.org/verify/L814U2LW1T48",
    linkLabel: "Verify Certificate",
  },
  {
    title: "Programming Fundamentals",
    issuer: "Udacity Nanodegree",
    date: "November 2024",
    description: "Verified Nanodegree program completion focused on core programming principles and logic formulation.",
    href: "https://www.udacity.com/certificate/e/2fbfbdae-6139-11ef-ab30-277dfc3d3ca8",
    linkLabel: "Verify Certificate",
  },
  {
    title: "Virtual Assistant Training",
    issuer: "EduCourse Online Learning",
    date: "December 2025",
    description: "Modules covering VA essentials, workflow tools, communication, and task management.",
    href: vaTrainingCert,
    linkLabel: "View Certificate",
  },
  {
    title: "Data Entry Certificate",
    issuer: "EduCourse Online Learning",
    date: "December 2025",
    description: "Trained in Microsoft Excel data management, workbook integrity, database formulas, and general office procedures.",
    href: dataEntryCert,
    linkLabel: "View Certificate",
  },
];

const projects = [
  {
    category: "AI & Healthcare",
    title: "Ethio-Vitality AI",
    description: "Gemini-powered wellness platform with Amharic/English support, role-based portals, and biometric simulator.",
    tags: ["FastAPI", "Gemini API"],
    github: "https://github.com/Dagi2730/ethio-vitality-ai",
    demo: "https://ethio-vitality-ai.vercel.app", // update to the real live URL
  },
  {
    category: "AI & NLP",
    title: "CrediTrust RAG Bot",
    description: "NLP-driven chatbot built with LangChain, FAISS, and sentence-transformers for document-grounded financial Q&A.",
    tags: ["LangChain", "Python"],
    github: "https://github.com/Dagi2730/crediTrust-chatbot",
  },
  {
    category: "Machine Learning",
    title: "Adey Fraud Detection",
    description: "End-to-end machine learning system covering the full data lifecycle from preprocessing to feature engineering.",
    tags: ["Python", "Scikit-learn"],
    github: "https://github.com/Dagi2730/adey-fraud-detection",
  },
  {
    category: "Full Stack",
    title: "Anditours Platform",
    description: "Full-stack travel and cultural exploration platform built with React, Node.js, Express, and MongoDB.",
    tags: ["React", "Node.js"],
    github: "https://github.com/Dagi2730/ANDITOURSS",
  },
  {
    category: "E-Commerce",
    title: "Shoppy E-Commerce",
    description: "Modern e-commerce application built with React and Tailwind CSS featuring complex cart state management.",
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/Dagi2730/Shoppy",
  },
  {
    category: "Data Automation",
    title: "Automated Inventory Systems",
    description: "Custom Google Sheets templates and financial tracking models utilizing advanced functions (SUMIFS, VLOOKUP).",
    tags: ["Google Sheets", "Python"],
    github: "https://github.com/Dagi2730",
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileResumeOpen, setMobileResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const resumeRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Close the resume dropdown on outside click.
  useEffect(() => {
    function handleClick(e) {
      if (resumeRef.current && !resumeRef.current.contains(e.target)) {
        setResumeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Scrollspy: highlight the nav link for whichever section is in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileResumeOpen(false);
  }, []);

  const navLinkClass = (id, extra = "") =>
    `transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded px-0.5 ${
      activeSection === id ? 'text-[#C9932B]' : 'hover:text-[#C9932B]'
    } ${extra}`;

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 relative ${darkMode ? 'bg-gray-950 text-gray-100' : 'bg-[#FAF8F4] text-[#1B2A4A]'}`}>

      {/* Skip link — first focusable element, invisible until tabbed to */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#C9932B] focus:text-[#1B2A4A] focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Subtle grain texture — sits above the background, below content,
          never intercepts clicks. Keeps flat color from looking flat. */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="relative z-10">

      {/* Navigation Bar */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md ${darkMode ? 'bg-gray-950/85' : 'bg-[#FAF8F4]/85'}`}>
        <div className={`flex justify-between items-center px-6 md:px-8 py-5 max-w-6xl mx-auto border-b ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
          <a href="#about" className="text-xl font-bold tracking-wider text-[#C9932B] font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded">DA</a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {NAV_LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={navLinkClass(id)} aria-current={activeSection === id ? 'true' : undefined}>
                {label}
              </a>
            ))}

            {/* Resume dropdown — three tailored versions */}
            <div className="relative" ref={resumeRef}>
              <button
                onClick={() => setResumeOpen((v) => !v)}
                aria-expanded={resumeOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1.5 font-semibold px-4 py-2 rounded-lg border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 hover:border-[#C9932B]' : 'border-[#1B2A4A]/20 hover:border-[#C9932B]'}`}
              >
                Resume <Chevron open={resumeOpen} />
              </button>
              <AnimatePresence>
                {resumeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute right-0 mt-2 w-56 rounded-xl border shadow-lg overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-[#E5E7EB]'}`}
                  >
                    {resumes.map((r) => (
                      <a
                        key={r.label}
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setResumeOpen(false)}
                        className={`block px-4 py-3 text-sm font-medium transition ${darkMode ? 'hover:bg-gray-800 text-gray-200' : 'hover:bg-[#FAF8F4] text-[#1B2A4A]'}`}
                      >
                        {r.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-pressed={darkMode}
              aria-label="Toggle dark mode"
              className={`p-2 rounded-lg border transition flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 bg-gray-900 text-yellow-400' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-lg border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 text-gray-100' : 'border-gray-300 text-[#1B2A4A]'}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`md:hidden overflow-hidden border-b ${darkMode ? 'border-gray-800 bg-gray-950' : 'border-[#E5E7EB] bg-[#FAF8F4]'}`}
            >
              <div className="flex flex-col px-6 py-4 gap-1 max-w-6xl mx-auto text-sm font-medium">
                {NAV_LINKS.map(({ id, label }) => (
                  <a key={id} href={`#${id}`} onClick={closeMobile} className={`py-2.5 ${navLinkClass(id)}`}>
                    {label}
                  </a>
                ))}

                <button
                  onClick={() => setMobileResumeOpen((v) => !v)}
                  aria-expanded={mobileResumeOpen}
                  className="flex items-center justify-between py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded"
                >
                  Resume <Chevron open={mobileResumeOpen} />
                </button>
                <AnimatePresence>
                  {mobileResumeOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="pl-3 flex flex-col gap-1 overflow-hidden">
                      {resumes.map((r) => (
                        <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" onClick={closeMobile} className={`py-2 text-sm ${darkMode ? 'text-gray-400 hover:text-[#C9932B]' : 'text-[#667089] hover:text-[#C9932B]'}`}>
                          {r.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  aria-pressed={darkMode}
                  className={`mt-2 self-start p-2 rounded-lg border flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 bg-gray-900 text-yellow-400' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}
                >
                  {darkMode ? '☀️ Light mode' : '🌙 Dark mode'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row justify-between items-center px-8 py-20 md:py-24 max-w-6xl mx-auto gap-12 overflow-hidden">
        {/* Faint dot-grid texture, fades out toward the edges */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage: `radial-gradient(${darkMode ? '#C9932B33' : '#1B2A4A22'} 1px, transparent 1px)`,
            backgroundSize: '22px 22px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 30% 40%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 30% 40%, black 20%, transparent 75%)',
          }}
        />
        <div className="flex-1 relative">
          <span className="text-[#C9932B] font-semibold text-xs tracking-widest uppercase bg-[#C9932B]/10 px-3 py-1 rounded-full">
            SOFTWARE ENGINEER · AI & ML DEVELOPER · OPERATIONS & VIRTUAL ASSISTANT
          </span>
          <h1 className={`font-display text-5xl md:text-7xl font-bold mt-6 mb-8 leading-tight tracking-tight ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>
            Dagmawit <br />
            <span className="text-[#C9932B]">Andargachew</span>
          </h1>
          <div className="flex gap-4 flex-wrap mb-12">
            <a href="#projects" className={`font-semibold px-8 py-4 rounded-xl transition shadow-md transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] focus-visible:ring-offset-2 ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200 focus-visible:ring-offset-gray-950' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90 focus-visible:ring-offset-[#FAF8F4]'}`}>
              View my work
            </a>

            {/* Mobile-friendly resume access — desktop users have the nav dropdown */}
            <div className="relative md:hidden">
              <button
                onClick={() => setResumeOpen((v) => !v)}
                aria-expanded={resumeOpen}
                className={`flex items-center gap-1.5 border-2 font-semibold px-8 py-4 rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 hover:border-[#C9932B] hover:text-[#C9932B]' : 'border-[#1B2A4A]/20 hover:border-[#C9932B] hover:text-[#C9932B]'}`}
              >
                Resume <Chevron open={resumeOpen} />
              </button>
              <AnimatePresence>
                {resumeOpen && (
                  <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className={`absolute left-0 mt-2 w-56 rounded-xl border shadow-lg overflow-hidden z-20 ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-[#E5E7EB]'}`}>
                    {resumes.map((r) => (
                      <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" onClick={() => setResumeOpen(false)} className={`block px-4 py-3 text-sm font-medium ${darkMode ? 'hover:bg-gray-800 text-gray-200' : 'hover:bg-[#FAF8F4] text-[#1B2A4A]'}`}>
                        {r.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#contact" className={`border-2 font-semibold px-8 py-4 rounded-xl transition transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-700 hover:border-[#C9932B] hover:text-[#C9932B]' : 'border-[#1B2A4A]/20 hover:border-[#C9932B] hover:text-[#C9932B]'}`}>
              Contact me
            </a>
          </div>

          {/* Stats strip — quick-scan credibility signals */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className={`font-display text-2xl md:text-3xl font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>{s.value}</dd>
                <dd className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-[#667089]'}`}>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative group flex-shrink-0">
          <div
            className="absolute -inset-6 rounded-full blur-2xl group-hover:opacity-80 transition duration-500"
            style={{ background: 'radial-gradient(circle, rgba(201,147,43,0.35) 0%, rgba(201,147,43,0.08) 55%, transparent 75%)' }}
          ></div>
          <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C9932B] to-amber-600 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-[#C9932B] overflow-hidden shadow-xl flex items-center justify-center bg-gray-100">
            {/* Hero image: kept eager (no lazy-load) since it's above the fold and is the page's LCP element */}
            <img src={headshot} alt="Portrait of Dagmawit Andargachew" className="w-full h-full object-cover object-center" />
          </div>
        </div>
      </section>

      {/* Pull-quote — breaks the page rhythm before the biography paragraph */}
      <div className="px-8 max-w-4xl mx-auto py-4">
        <p className={`font-display text-xl md:text-2xl font-medium italic leading-snug ${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/70'}`}>
          "Bridging technical precision with executive operations — building AI agents and automations that ship, not just prototype."
        </p>
      </div>

      {/* About / Biography Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="about" className={`relative px-8 py-20 max-w-6xl mx-auto border-t scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className="mb-12">
          <Eyebrow>Biography</Eyebrow>
          <h2 className={`font-display text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>About me</h2>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 text-sm md:text-base leading-relaxed p-8 md:p-12 rounded-2xl border shadow-sm ${darkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-white border-[#E5E7EB]'}`}>
          <div>
            <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              I am a final-year <strong className="text-[#C9932B]">Software Engineering student at Adama Science and Technology University (ASTU)</strong> and a dedicated AI & Machine Learning Developer based in Addis Ababa, Ethiopia. My focus lies at the intersection of robust backend engineering, intelligent LLM/RAG pipelines, and high-performance frontend interfaces.
            </p>
            <p className={`${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              Whether developing end-to-end fraud detection models, building NLP-driven financial chatbots, or managing remote executive workflows and Google Workspace operations, I am driven by structural precision, technical excellence, and impactful execution.
            </p>
          </div>
          <div>
            <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              Recognized as a <strong className="text-[#C9932B]">WAAW Foundation Scholar</strong>, I actively combine my technical background with leadership roles—serving as a Technical Coordinator and Youth Lead for university student organizations, mentoring peers, and driving collaborative digital initiatives.
            </p>
            <p className={`${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              I thrive in environments that challenge me to solve complex problems, optimize data pipelines, and ship production-ready software solutions that make a tangible difference.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="skills" className={`relative px-8 py-20 max-w-6xl mx-auto border-t scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className="mb-12">
          <Eyebrow>Skills</Eyebrow>
          <h2 className={`font-display text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>What I work with</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div key={group.title} className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
              <h3 className={`font-display text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>{group.title}</h3>
              <ul className={`space-y-3 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-2">
                    <span>{item.name}</span>
                    <ProficiencyDots level={item.level} darkMode={darkMode} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="projects" className={`relative px-8 py-20 max-w-6xl mx-auto border-t scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
          <div>
            <Eyebrow>Projects</Eyebrow>
            <h2 className={`font-display text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Selected work</h2>
          </div>
          <div className="flex gap-2 flex-wrap text-xs font-semibold">
            <span className={`px-4 py-2 rounded-full border shadow-sm ${darkMode ? 'border-gray-700 bg-gray-900 text-[#C9932B]' : 'border-[#E5E7EB] bg-white text-[#C9932B]'}`}>All Projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className={`h-full rounded-2xl border overflow-hidden flex flex-col transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
              <ProjectHeader category={project.category} />
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">{project.category}</span>
                <h3 className={`font-display text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>{project.title}</h3>
                <p className={`text-sm mb-6 flex-1 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                  {project.description}
                </p>
                <div className="flex gap-2 mb-6 flex-wrap">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm font-semibold text-[#C9932B] mt-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded">GitHub Code ↗</a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded">Live Demo ↗</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="experience" className={`relative px-8 py-20 max-w-6xl mx-auto border-t scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className="mb-4">
          <Eyebrow>Experience</Eyebrow>
          <h2 className={`font-display text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Background</h2>
        </div>
        <p className={`text-sm mb-10 max-w-2xl ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
          Education first, then roles in reverse-chronological order. Several roles overlap — I split time between client VA work and freelance development throughout 2025.
        </p>

        <div className="space-y-8 max-w-3xl border-l-2 border-[#C9932B]/40 pl-6 ml-2">
          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>🎓</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>B.Sc. Software Engineering — Adama Science and Technology University (ASTU)</h3>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-[#1B2A4A]'}`}>Expected 2027</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Final-year standing. Recognized as a WAAW Foundation Scholar. Studies span full-stack development, blockchain, AI search algorithms, and digital forensics.
            </p>
          </div>

          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>1</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Virtual Assistant & Operations — Effortless Help LLC</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">Current</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Handling remote operational tasks, client outreach coordination, and digital workflow management with precision and executive organization.
            </p>
          </div>

          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>2</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Web Developer & Data Analyst (Freelance)</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2024 – Present</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Designing full-stack web applications and machine learning/data pipelines for clients, delivering responsive UIs and tailored Python analytics solutions.
            </p>
          </div>

          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>3</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Full-Stack Developer Intern — Omishtu-Joy Tech Solutions</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2025 – 11/2025</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Engineered responsive user interfaces using Vue.js and Inertia.js, integrated RESTful backend APIs, and managed client website deployments via cPanel.
            </p>
          </div>

          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>4</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Sales & Customer Support Assistant — Safe Transport Service</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">05/2025 – 08/2025</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Accurately entered and updated client records, managed daily structured remote workflows, and handled professional correspondence with zero error tolerance.
            </p>
          </div>

          <div className="relative">
            <span className={`absolute -left-[33px] top-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${darkMode ? "bg-gray-950" : "bg-[#FAF8F4]"} border-[#C9932B] text-[#C9932B]`}>5</span>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`font-display text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Technical Coordinator & Youth Lead — Rotaract Club / Ideeza Club, ASTU</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">2025 – Present</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Managed executive coordination, scheduled workshops, structured shared workspace administration, and drafted project proposals.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Certifications Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="certifications" className={`relative px-8 py-20 max-w-6xl mx-auto border-t scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className="mb-12">
          <Eyebrow>Credentials</Eyebrow>
          <h2 className={`font-display text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Certifications & Training</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className={`h-full rounded-2xl border p-6 flex gap-4 transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}
            >
              <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${darkMode ? 'bg-gray-800' : 'bg-[#FAF8F4]'}`}>
                <CertIcon darkMode={darkMode} />
              </div>
              <div className="flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider mb-1">{cert.issuer}</p>
                <h3 className={`font-display text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>{cert.title}</h3>
                <p className={`text-xs mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{cert.date}</p>
                <p className={`text-sm mb-4 flex-1 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>{cert.description}</p>
                <a href={cert.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#C9932B] hover:underline mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded">
                  {cert.linkLabel} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: "easeOut" }} id="contact" className={`relative px-8 py-24 max-w-4xl mx-auto border-t text-center scroll-mt-24 ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`absolute -top-[5px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 ${darkMode ? 'bg-gray-950 border border-gray-700' : 'bg-[#FAF8F4] border border-[#C9932B]'}`}></div>
        <div className={`inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest ${darkMode ? 'bg-gray-900 text-[#C9932B] border border-gray-800' : 'bg-amber-50 text-[#C9932B] border border-amber-200'}`}>
          Get in Touch
        </div>
        <h2 className={`font-display text-3xl md:text-4xl font-bold mb-8 tracking-tight ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>
          Let's Connect
        </h2>
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <a href="mailto:dagmawitandargachew@gmail.com" className={`px-8 py-4 rounded-xl font-semibold transition shadow-md transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] focus-visible:ring-offset-2 ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200 focus-visible:ring-offset-gray-950' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90 focus-visible:ring-offset-[#FAF8F4]'}`}>
            Send Email ✉️
          </a>
          <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className={`px-6 py-4 rounded-xl border-2 font-semibold transition transform hover:-translate-y-0.5 hover:border-[#C9932B] hover:text-[#C9932B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-800 bg-gray-900 text-gray-300' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}>
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/dagmawit-andargachew/" target="_blank" rel="noopener noreferrer" className={`px-6 py-4 rounded-xl border-2 font-semibold transition transform hover:-translate-y-0.5 hover:border-[#C9932B] hover:text-[#C9932B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] ${darkMode ? 'border-gray-800 bg-gray-900 text-gray-300' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}>
            LinkedIn ↗
          </a>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className={`py-10 border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-[#667089]'}`}>
            © 2026 Dagmawit Andargachew — Addis Ababa, Ethiopia.
          </p>
          <SocialLinks darkMode={darkMode} className="text-xs font-medium" />
          <a href="#about" className={`text-xs font-semibold hover:text-[#C9932B] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
            Back to top ↑
          </a>
        </div>
      </footer>
      </div>
    </div>
  );
}

export default App;