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
          <a href="#certifications" className="hover:text-[#C9932B] transition">Certifications</a>
          <a href="#contact" className="hover:text-[#C9932B] transition">Contact</a>
          
          {/* Dark / Light Mode Toggle Button */}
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
        </div>

        {/* Real Headshot Photo Frame with Glow Effect */}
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
              I am a final-year <strong className="text-[#C9932B]">Software Engineering student at Adama Science and Technology University (ASTU)</strong>[cite: 1, 2] and a dedicated AI & Machine Learning Developer based in Addis Ababa, Ethiopia[cite: 2]. My focus lies at the intersection of robust backend engineering, intelligent LLM/RAG pipelines, and high-performance frontend interfaces.
            </p>
            <p className={`${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              Whether developing end-to-end fraud detection models, building NLP-driven financial chatbots[cite: 2], or managing remote executive workflows and Google Workspace operations[cite: 4, 8], I am driven by structural precision, technical excellence, and impactful execution.
            </p>
          </div>
          <div>
            <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              Recognized as a <strong className="text-[#C9932B]">WAAW Foundation Scholar</strong>[cite: 2], I actively combine my technical background with leadership roles—serving as a Technical Coordinator and Youth Lead for university student organizations[cite: 2, 4], mentoring peers, and driving collaborative digital initiatives.
            </p>
            <p className={`${darkMode ? 'text-gray-300' : 'text-[#1B2A4A]/80'}`}>
              I thrive in environments that challenge me to solve complex problems, optimize data pipelines, and ship production-ready software solutions that make a tangible difference[cite: 2].
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">SKILLS</span>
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
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Soft Skills & Leadership</h3>
            <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              <li>• Executive Communication & Reporting</li>
              <li>• Cross-Functional Team Leadership</li>
              <li>• Structured Problem Solving</li>
              <li>• Fast Learning & Adaptability</li>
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
            <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">02 / PROJECTS</span>
            <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Selected work</h2>
          </div>
          <div className="flex gap-2 flex-wrap text-xs font-semibold">
            <span className={`px-4 py-2 rounded-full border shadow-sm ${darkMode ? 'border-gray-700 bg-gray-900 text-[#C9932B]' : 'border-[#E5E7EB] bg-white text-[#C9932B]'}`}>All Projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80" alt="Ethio-Vitality AI" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">AI & Healthcare</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Ethio-Vitality AI</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Gemini-powered wellness platform with Amharic/English support, role-based portals, and biometric simulator[cite: 2].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>FastAPI</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Gemini API</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" alt="CrediTrust RAG Bot" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">AI & NLP</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>CrediTrust RAG Bot</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                NLP-driven chatbot built with LangChain, FAISS, and sentence-transformers for document-grounded financial Q&A[cite: 2].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>LangChain</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80" alt="Adey Fraud Detection" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Machine Learning</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Adey Fraud Detection</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                End-to-end machine learning system covering the full data lifecycle from preprocessing to feature engineering[cite: 7].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Python</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Scikit-learn</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 4 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80" alt="Anditours Platform" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Full Stack</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Anditours Platform</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Full-stack travel and cultural exploration platform built with React, Node.js, Express, and MongoDB[cite: 7].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>React</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Node.js</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 5 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80" alt="Shoppy E-Commerce" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">E-Commerce</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Shoppy E-Commerce</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Modern e-commerce application built with React and Tailwind CSS featuring complex cart state management[cite: 3].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>React</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Tailwind CSS</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 6 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=600&q=80" alt="Yishak Arts Portfolio" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Full Stack & CMS</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Yishak Arts Portfolio</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Online art gallery and client portfolio built using Vue.js, Laravel, and Inertia.js with cPanel deployment[cite: 3].
              </p>
              <div className="flex gap-2 mb-6 flex-wrap">
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Laravel</span>
                <span className={`text-xs px-3 py-1 rounded-md font-medium ${darkMode ? 'bg-gray-800 text-[#C9932B]' : 'bg-[#FAF8F4] text-[#C9932B] border border-gray-200'}`}>Vue.js</span>
              </div>
              <div className="flex gap-4 text-sm font-semibold text-[#C9932B]">
                <a href="https://github.com/Dagi2730" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">GitHub Code ↗</a>
              </div>
            </div>
          </div>

          {/* Project 7 */}
          <div className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition group hover:shadow-lg ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <div className="h-48 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" alt="Automated Inventory Systems" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Data Automation</span>
              <h3 className={`text-xl font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Automated Inventory Systems</h3>
              <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
                Custom Google Sheets templates and financial tracking models utilizing advanced functions (SUMIFS, VLOOKUP)[cite: 6].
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
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">EXPERIENCE</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Where I've worked</h2>
        </div>

        <div className="space-y-8 max-w-3xl border-l-2 border-[#C9932B]/40 pl-6 ml-2">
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
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2024 – Present[cite: 2]</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Designing full-stack web applications and machine learning/data pipelines for clients, delivering responsive UIs and tailored Python analytics solutions[cite: 2].
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Full-Stack Developer Intern — Omishtu-Joy Tech Solutions</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">08/2025 – 11/2025[cite: 2]</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Engineered responsive user interfaces using Vue.js and Inertia.js, integrated RESTful backend APIs, and managed client website deployments via cPanel[cite: 2].
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Sales & Customer Support Assistant — Safe Transport Service</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">05/2025 – 08/2025[cite: 4, 8]</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Accurately entered and updated client records, managed daily structured remote workflows, and handled professional correspondence with zero error tolerance[cite: 4, 8].
            </p>
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Technical Coordinator & Youth Lead — Rotaract Club / Ideeza Club, ASTU</h3>
              <span className="text-xs text-[#C9932B] font-semibold bg-[#C9932B]/10 px-3 py-1 rounded-full w-fit">2025 – Present[cite: 2]</span>
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Managed executive coordination, scheduled workshops, structured shared workspace administration, and drafted project proposals[cite: 2, 4].
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`px-8 py-20 max-w-6xl mx-auto border-t ${darkMode ? 'border-gray-800' : 'border-[#E5E7EB]'}`}>
        <div className="mb-12">
          <span className="text-[#C9932B] text-xs font-semibold tracking-widest uppercase">03 / CREDENTIALS</span>
          <h2 className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Certifications & Training</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Data Science & AI</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Kifiya AI Mastery Program</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              12-week intensive data science track covering Python, SQL, Exploratory Data Analysis (EDA), and Machine Learning[cite: 2, 4].
            </p>
          </div>

          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Scholarship & STEM</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>WAAW Foundation Scholar</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Data Science Foundations and leadership scholarship recipient recognizing academic excellence in STEM[cite: 2, 4].
            </p>
          </div>

          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Hackathon</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Cursor AI Hackathon Ethiopia</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Certificate of participation at Adwa Museum, in partnership with the Ministry of Innovation and Technology (MinT) and Ethio telecom.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Virtual Assistance</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Virtual Assistant Training</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Mastered task management, productivity suites, and remote executive support workflows[cite: 4, 8].
            </p>
          </div>

          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Data Administration</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Data Entry Certificate</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Validated proficiency in advanced Microsoft Excel functions, data management, and professional filing systems[cite: 4, 8].
            </p>
          </div>

          <div className={`p-6 rounded-2xl border transition hover:shadow-md ${darkMode ? 'bg-gray-900 border-gray-800 hover:border-[#C9932B]' : 'bg-white border-[#E5E7EB] hover:border-[#C9932B]'}`}>
            <span className="text-xs font-semibold text-[#C9932B] uppercase tracking-wider">Professional Training</span>
            <h3 className={`text-lg font-bold mt-1 mb-2 ${darkMode ? 'text-white' : 'text-[#1B2A4A]'}`}>Udacity & Coursera Certifications</h3>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-[#667089]'}`}>
              Completed specialized coursework focusing on programming fundamentals, web development, and cloud tools.
            </p>
          </div>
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