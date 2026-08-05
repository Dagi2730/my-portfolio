import React, { useState, useEffect } from 'react';
import headshot from './assets/Dagmawit_Headshot.jpg';
import kifiyaCert from './assets/Dagmawit Andargachew.pdf';
import googleAICert from './assets/Coursera L814U2LW1T48.pdf';
import udacityCert from './assets/Udacity.pdf';
import vaTrainingCert from './assets/virtualA edu.pdf';
import dataEntryCert from './assets/DA certificate.pdf';

// Project category → icon + gradient. Clean, intentional-looking headers
// that don't depend on screenshots or stock photos. Swap any of these
// for a real screenshot later just by replacing <ProjectHeader .../>
// with an <img src={yourScreenshot} .../> — no other changes needed.
const categoryStyle = {
  "AI & Healthcare": { gradient: "from-[#1B2A4A] to-[#0f4c4c]", icon: "heart" },
  "AI & NLP": { gradient: "from-[#1B2A4A] to-[#2C3E63]", icon: "chat" },
  "Machine Learning": { gradient: "from-[#1B2A4A] to-[#4a2c1b]", icon: "shield" },
  "Full Stack": { gradient: "from-[#1B2A4A] to-[#3d2c63]", icon: "globe" },
  "E-Commerce": { gradient: "from-[#1B2A4A] to-[#63432c]", icon: "cart" },
  "Data Automation": { gradient: "from-[#1B2A4A] to-[#2c4a63]", icon: "sheet" },
};

const icons = {
  heart: <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 5 6 5c2 0 3.5 1.2 4 2.5C10.5 6.2 12 5 14 5c3.5 0 5.5 3.5 3.5 7.5C19 16.65 12 21 12 21z" />,
  chat: <path d="M4 4h16v12H7l-3 3V4z" />,
  shield: <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9z" /></>,
  cart: <path d="M3 4h2l2.4 12.4A2 2 0 0 0 9.36 18H18a2 2 0 0 0 1.96-1.6L21 8H6" />,
  sheet: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M4 9h16M4 14h16M9 3v18" /></>,
};

function ProjectHeader({ category }) {
  const style = categoryStyle[category] || categoryStyle["Full Stack"];
  return (
    <div className={`h-48 overflow-hidden relative bg-gradient-to-br ${style.gradient} flex items-center justify-center`}>
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#C9932B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="opacity-90 group-hover:scale-110 transition duration-500">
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

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-950 text-gray-100' : 'bg-[#FAF8F4] text-[#1B2A4A]'}`}>

      {/* Navigation Bar */}
      <nav className={`flex justify-between items-center px-8 py-6 max-w-6xl mx-auto border-b ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="text-xl font-bold tracking-wider text-[#C9932B]">DA</div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-[#C9932B] transition">About</a>
          <a href="#skills" className="hover:text-[#C9932B] transition">Skills</a>
          <a href="#projects" className="hover:text-[#C9932B] transition">Projects</a>
          <a href="#experience" className="hover:text-[#C9932B] transition">Experience</a>
          <a href="#certifications" className="hover:text-[#C9932B] transition">Certifications</a>
          <a href="#contact" className="hover:text-[#C9932B] transition">Contact</a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition flex items-center gap-2 ${darkMode ? 'border-gray-700 bg-gray-900 text-yellow-400' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}
            title="Toggle Theme"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row justify-between items-center px-8 py-24 max-w-6xl mx-auto gap-12">
        <div className="flex-1">
          <span className="text-[#C9932B] font-semibold text-xs tracking-widest uppercase bg-[#C9932B]/10 px-3 py-1 rounded-full">
            SOFTWARE ENGINEER · AI & ML DEVELOPER
          </span>
          <h1 className={`text-5xl md:text-7xl font-extrabold mt-6 mb-8 leading-tight tracking-tight ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>
            Dagmawit <br />
            <span className="text-[#C9932B]">Andargachew</span>
          </h1>
          <div className="flex gap-4 flex-wrap">
            <a href="#projects" className={`font-semibold px-8 py-4 rounded-xl transition shadow-md transform hover:-translate-y-0.5 ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90'}`}>
              View my work
            </a>
            <a href="#contact" className={`border-2 font-semibold px-8 py-4 rounded-xl transition transform hover:-translate-y-0.5 ${darkMode ? 'border-gray-700 hover:border-[#C9932B] hover:text-[#C9932B]' : 'border-[#1B2A4A]/20 hover:border-[#C9932B] hover:text-[#C9932B]'}`}>
              Contact me
            </a>
          </div>
          {/* Resume button removed for now — bring it back (as a single link,
              or the dropdown pattern below) once you've settled on your
              resume version(s):
              <div className="relative group">
                <button>Download Resume ▾</button>
                <div className="... dropdown ...">
                  <a href={resumeEngineering}>Software Engineering</a>
                  <a href={resumeVA}>Virtual Assistant / Ops</a>
                  <a href={resumeGeneral}>General</a>
                </div>
              </div>
          */}
        </div>

        <div className="relative group flex-shrink-0">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-[#C9932B] to-amber-600 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-[#C9932B] overflow-hidden shadow-xl flex items-center justify-center bg-gray-100">
            <img src={headshot} alt="Dagmawit Andargachew" className="w-full h-full object-cover object-center" />
          </div>
        </div>
      </section>

      {/* About / Biography Section */}
      <section id="about" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">01 / BIOGRAPHY</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>About me</h2>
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
      </section>

      {/* Skills Section */}
      <section id="skills" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">02 / SKILLS</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>What I work with</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>AI & Data Science</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Python, PyTorch & Scikit-learn</li>
              <li>• LangChain & RAG Pipelines</li>
              <li>• Vector Databases (FAISS)</li>
              <li>• SQL & Data Pipelines</li>
            </ul>
          </div>

          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Full-Stack Development</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• React & Next.js</li>
              <li>• Vue.js & Inertia.js</li>
              <li>• FastAPI & Node.js</li>
              <li>• Tailwind CSS & UI Design</li>
            </ul>
          </div>

          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Professional Operations</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Google Workspace Administration</li>
              <li>• Workflow Automation & Tooling</li>
              <li>• Data Entry & Accuracy Verification</li>
              <li>• Executive Support & Coordination</li>
            </ul>
          </div>

          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Tools & Infrastructure</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Git & GitHub Version Control</li>
              <li>• Docker & API Testing (Postman)</li>
              <li>• cPanel Web Hosting Management</li>
              <li>• VS Code & Linux Workflows</li>
            </ul>
          </div>

          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Leadership & Coordination</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Senior Secretary, 2,000-student university church community</li>
              <li>• Technical Coordinator & Youth Lead, Rotaract/Ideeza Club, ASTU</li>
              <li>• Ran multi-day cold-outreach campaigns for cleaning-services client</li>
              <li>• Managed two concurrent client accounts (VA + freelance dev) in parallel</li>
            </ul>
          </div>

          <div className={`p-8 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Spreadsheet & Analytics</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Advanced Google Sheets & Excel</li>
              <li>• Streamlit Dashboard Development</li>
              <li>• Pivot Tables & Automated Trackers</li>
              <li>• Technical Workflow Documentation</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
          <div>
            <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">03 / PROJECTS</span>
            <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Selected work</h2>
          </div>
          <div className="flex gap-2 flex-wrap text-xs font-semibold">
            <span className={`px-4 py-2 rounded-full border shadow-sm ${darkMode ? 'border-gray-700 bg-gray-900 text-[#C9932B]' : 'border-[#E5E7EB] bg-white text-[#C9932B]'}`}>All Projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="AI & Healthcare" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">AI & Healthcare</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Ethio-Vitality AI</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Gemini-powered wellness platform with Amharic/English support, role-based portals, and biometric simulator.
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>FastAPI</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Gemini API</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730/ethio-vitality-ai" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="AI & NLP" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">AI & NLP</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>CrediTrust RAG Bot</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                NLP-driven chatbot built with LangChain, FAISS, and sentence-transformers for document-grounded financial Q&A.
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>LangChain</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730/crediTrust-chatbot" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="Machine Learning" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Machine Learning</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Adey Fraud Detection</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                End-to-end machine learning system covering the full data lifecycle from preprocessing to feature engineering.
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Scikit-learn</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730/adey-fraud-detection" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="Full Stack" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Full Stack</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Anditours Platform</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Full-stack travel and cultural exploration platform built with React, Node.js, Express, and MongoDB.
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>React</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Node.js</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730/ANDITOURSS" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="E-Commerce" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">E-Commerce</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Shoppy E-Commerce</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Modern e-commerce application built with React and Tailwind CSS featuring complex cart state management.
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>React</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Tailwind CSS</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730/Shoppy" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <ProjectHeader category="Data Automation" />
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Data Automation</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Automated Inventory Systems</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Custom Google Sheets templates and financial tracking models utilizing advanced functions (SUMIFS, VLOOKUP).
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Google Sheets</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-4">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">04 / EXPERIENCE</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Where I've worked</h2>
        </div>
        <p className={`text-sm mb-10 max-w-2xl ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
          Note: several roles below overlap — I split time between client VA work and freelance development throughout 2025.
        </p>

        <div className="space-y-8 max-w-3xl border-l-2 border-[#C9932B]/40 pl-6 ml-2">
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>B.Sc. Software Engineering — Adama Science and Technology University (ASTU)</h3>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-[#1B2A4A]'}`}>Expected 2027</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Final-year standing. Recognized as a WAAW Foundation Scholar. Studies span full-stack development, blockchain, AI search algorithms, and digital forensics.
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Virtual Assistant & Operations — Effortless Help LLC</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">Current</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Handling remote operational tasks, client outreach coordination, and digital workflow management with precision and executive organization.
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Web Developer & Data Analyst (Freelance)</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2024 – Present</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Designing full-stack web applications and machine learning/data pipelines for clients, delivering responsive UIs and tailored Python analytics solutions.
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Full-Stack Developer Intern — Omishtu-Joy Tech Solutions</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2025 – 11/2025</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Engineered responsive user interfaces using Vue.js and Inertia.js, integrated RESTful backend APIs, and managed client website deployments via cPanel.
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Sales & Customer Support Assistant — Safe Transport Service</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">05/2025 – 08/2025</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Accurately entered and updated client records, managed daily structured remote workflows, and handled professional correspondence with zero error tolerance.
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Technical Coordinator & Youth Lead — Rotaract Club / Ideeza Club, ASTU</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">2025 – Present</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Managed executive coordination, scheduled workshops, structured shared workspace administration, and drafted project proposals.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">05 / CREDENTIALS</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Certifications & Training</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-6 flex gap-4 transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}
            >
              <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${darkMode ? 'bg-gray-800' : 'bg-[#FAF8F4]'}`}>
                <CertIcon darkMode={darkMode} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider mb-1">{cert.issuer}</p>
                <h3 className={`text-lg font-bold mb-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>{cert.title}</h3>
                <p className={`text-xs mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{cert.date}</p>
                <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>{cert.description}</p>
                <a href={cert.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#C9932B] hover:underline">
                  {cert.linkLabel} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`px-8 py-24 max-w-4xl mx-auto border-t text-center ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className={`inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest ${darkMode ? 'bg-gray-900 text-[#C9932B] border border-gray-800' : 'bg-amber-50 text-[#C9932B] border border-amber-200'}`}>
          Get in Touch
        </div>
        <h2 className={`text-3xl md:text-4xl font-bold mb-8 tracking-tight ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>
          Let's Connect
        </h2>
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <a href="mailto:dagmawitandargachew@gmail.com" className={`px-8 py-4 rounded-xl font-semibold transition shadow-md transform hover:-translate-y-0.5 ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90'}`}>
            Send Email ✉️
          </a>
          <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className={`px-6 py-4 rounded-xl border-2 font-semibold transition transform hover:-translate-y-0.5 hover:border-[#C9932B] hover:text-[#C9932B] ${darkMode ? 'border-gray-800 bg-gray-900 text-gray-300' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}>
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/dagmawit-andargachew/" target="_blank" rel="noopener noreferrer" className={`px-6 py-4 rounded-xl border-2 font-semibold transition transform hover:-translate-y-0.5 hover:border-[#C9932B] hover:text-[#C9932B] ${darkMode ? 'border-gray-800 bg-gray-900 text-gray-300' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}>
            LinkedIn ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center text-xs border-t ${darkMode ? 'border-gray-800 text-gray-500' : 'border-[#E5E7EB] text-[#667089]'}`}>
        © 2026 Dagmawit Andargachew — Addis Ababa, Ethiopia. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;