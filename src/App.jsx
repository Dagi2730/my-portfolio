import React, { useState, useEffect } from 'react';
import headshot from './assets/Dagmawit_Headshot.jpg';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Sync dark mode class with HTML document root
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
          <a href="#contact" className="hover:text-[#C9932B] transition">Contact</a>
          
          {/* Dark / Light Mode Toggle Button */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition ${darkMode ? 'border-gray-700 bg-gray-900 text-yellow-400' : 'border-gray-300 bg-white text-[#1B2A4A]'}`}
            title="Toggle Theme"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row justify-between items-center px-8 py-20 max-w-6xl mx-auto gap-12">
        <div className="flex-1">
          <span className="text-[#C9932B] font-semibold text-xs tracking-widest uppercase">
            SOFTWARE ENGINEERING STUDENT · ML DEVELOPER
          </span>
          <h1 className={`text-4xl md:text-5xl font-bold mt-3 mb-6 leading-tight ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>
            Hi, I'm Dagmawit Andargachew
          </h1>
          <p className={`text-base md:text-lg mb-8 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-[#667089]'}`}>
            Bridging technical precision with executive operations — building AI agents and automations that ship, not just prototype.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className={`font-semibold px-6 py-3 rounded-lg transition ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90'}`}>
              View my work
            </a>
            <a href="#contact" className={`border font-semibold px-6 py-3 rounded-lg transition ${darkMode ? 'border-gray-700 hover:border-[#C9932B] hover:text-[#C9932B]' : 'border-[#1B2A4A]/20 hover:border-[#C9932B] hover:text-[#C9932B]'}`}>
              Contact me
            </a>
          </div>
        </div>

        {/* Real Headshot Photo Frame */}
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-[#C9932B] overflow-hidden shadow-md flex items-center justify-center bg-gray-100">
          <img src={headshot} alt="Dagmawit Andargachew" className="w-full h-full object-cover object-center" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">SKILLS</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>What I work with</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className={`p-8 rounded-xl border transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Technical expertise</h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Python, PyTorch, FastAPI, JavaScript, SQL, Git
            </p>
          </div>

          <div className={`p-8 rounded-xl border transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Professional operations</h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Workflow automation, HubSpot CRM, data management, executive support
            </p>
          </div>

          <div className={`p-8 rounded-xl border transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Tools & platforms</h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              VS Code, Linux, Netlify, Google Workspace
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">PROJECTS</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Selected work</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className={`rounded-xl border overflow-hidden flex flex-col justify-between transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className={`h-40 flex items-center justify-center text-xs tracking-wider uppercase font-medium ${darkMode ? 'bg-[#1B2A4A] text-gray-300' : 'bg-[#1B2A4A] text-gray-200'}`}>
              screenshot
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Time-series forecasting</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Deep learning model for demand prediction
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>PyTorch</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="#live" className="hover:underline">Live demo</a>
                <a href="#github" className="hover:underline">GitHub</a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className={`rounded-xl border overflow-hidden flex flex-col justify-between transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className={`h-40 flex items-center justify-center text-xs tracking-wider uppercase font-medium ${darkMode ? 'bg-[#1B2A4A] text-gray-300' : 'bg-[#1B2A4A] text-gray-200'}`}>
              screenshot
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Inventory app</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Full-stack inventory management with FastAPI
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>FastAPI</span>
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>React</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="#live" className="hover:underline">Live demo</a>
                <a href="#github" className="hover:underline">GitHub</a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className={`rounded-xl border overflow-hidden flex flex-col justify-between transition ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className={`h-40 flex items-center justify-center text-xs tracking-wider uppercase font-medium ${darkMode ? 'bg-[#1B2A4A] text-gray-300' : 'bg-[#1B2A4A] text-gray-200'}`}>
              screenshot
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>CrediTrust RAG bot</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Complaint-analysis chatbot using LangChain + FAISS
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>LangChain</span>
                <span className={`text-xs px-3 py-1 rounded font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Gemini</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="#live" className="hover:underline">Live demo</a>
                <a href="#github" className="hover:underline">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">EXPERIENCE</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Where I've worked</h2>
        </div>

        <div className="space-y-8 max-w-3xl border-l-2 border-[#C9932B]/40 pl-6 ml-2">
          <div>
            <div className="flex justify-between items-center mb-1 flex-wrap">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Virtual Assistant — Effortless Help LLC</h3>
              <span className="text-xs text-[#C9932B] font-semibold">Current</span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Handling remote operational tasks, client outreach coordination, and digital workflow management.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 flex-wrap">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Software Engineering Student — ASTU</h3>
              <span className="text-xs text-[#C9932B] font-semibold">Final year, expected 2027</span>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Focusing on full-stack web engineering, algorithms, and applied machine learning architectures.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 flex-wrap">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>WAAW Foundation Scholarship recipient</h3>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Recognized for academic excellence and leadership potential in STEM disciplines.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1 flex-wrap">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Student leadership roles</h3>
            </div>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              University church community senior secretary, Rotaract Club technical coordinator, and Ideeza Club youth lead.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`px-8 py-20 max-w-6xl mx-auto border-t text-center ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Let's Connect</h2>
        <p className={`max-w-xl mx-auto mb-8 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
          I'm always open to discussing new projects, machine learning opportunities, or tech roles. Reach out and let's build something amazing together!
        </p>
        <a href="mailto:dagmawit@example.com" className={`inline-block font-semibold px-8 py-3 rounded-lg transition ${darkMode ? 'bg-white text-gray-950 hover:bg-gray-200' : 'bg-[#1B2A4A] text-[#FAF8F4] hover:bg-opacity-90'}`}>
          Get in Touch
        </a>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center text-xs border-t ${darkMode ? 'border-gray-800 text-gray-500' : 'border-[#E5E7EB] text-[#667089]'}`}>
        © 2026 Dagmawit Andargachew. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;