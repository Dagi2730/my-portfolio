import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-slate-100 font-sans">
      {/* Navigation Bar */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-6xl mx-auto border-b border-slate-800">
        <div className="text-xl font-bold tracking-wider text-gold-400">DA</div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#about" className="hover:text-gold-400 transition">About</a>
          <a href="#skills" className="hover:text-gold-400 transition">Skills</a>
          <a href="#projects" className="hover:text-gold-400 transition">Projects</a>
          <a href="#experience" className="hover:text-gold-400 transition">Experience</a>
          <a href="#contact" className="hover:text-gold-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row justify-between items-center px-8 py-20 max-w-6xl mx-auto gap-12">
        <div className="flex-1">
          <span className="text-gold-400 font-semibold text-sm tracking-widest uppercase">
            Software Engineering Student · ML Developer
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-6 leading-tight">
            Hi, I'm Dagmawit Andargachew
          </h1>
          <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
            Bridging technical precision with executive operations — building AI agents and automations that ship, not just prototype.
          </p>
          <div className="flex gap-4">
            <a href="#projects" className="bg-gold-400 text-navy-900 font-semibold px-6 py-3 rounded-lg hover:bg-gold-500 transition">
              View my work
            </a>
            <a href="#contact" className="border border-slate-700 font-semibold px-6 py-3 rounded-lg hover:border-gold-400 hover:text-gold-400 transition">
              Contact me
            </a>
          </div>
        </div>

        {/* Photo Placeholder Frame */}
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-gold-400 flex items-center justify-center bg-navy-800 shadow-xl">
          <span className="text-gold-400 text-sm tracking-wider">photo</span>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-8 py-20 max-w-6xl mx-auto border-t border-slate-800">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-100">Technical Expertise</h2>
          <p className="text-slate-400 mt-2">Tools and technologies I use to bring ideas to life</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition">
            <h3 className="text-xl font-semibold text-gold-400 mb-4">Backend & Languages</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• Python</li>
              <li>• FastAPI</li>
              <li>• SQL & Databases</li>
              <li>• REST APIs</li>
            </ul>
          </div>

          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition">
            <h3 className="text-xl font-semibold text-gold-400 mb-4">Machine Learning & AI</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• PyTorch & Scikit-learn</li>
              <li>• Time-Series Forecasting</li>
              <li>• RNN, LSTM & GRU Models</li>
              <li>• Data Preprocessing</li>
            </ul>
          </div>

          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition">
            <h3 className="text-xl font-semibold text-gold-400 mb-4">Frontend & Workflow</h3>
            <ul className="space-y-2 text-slate-300">
              <li>• React & Vite</li>
              <li>• Tailwind CSS</li>
              <li>• Git & GitHub</li>
              <li>• Agile & Operations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-8 py-20 max-w-6xl mx-auto border-t border-slate-800">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-100">Featured Projects</h2>
          <p className="text-slate-400 mt-2">Some of the technical systems and models I've built</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition flex flex-col justify-between">
            <div>
              <div className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-2">Machine Learning · Time Series</div>
              <h3 className="text-2xl font-bold text-slate-100 mb-3">Multivariate Climate Forecasting</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Evaluated and compared SimpleRNN, LSTM, and GRU neural network architectures for multivariate temperature prediction on time-series climate data.
              </p>
            </div>
            <div className="flex gap-4">
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">Python</span>
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">PyTorch</span>
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">LSTM / GRU</span>
            </div>
          </div>

          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition flex flex-col justify-between">
            <div>
              <div className="text-gold-400 text-xs font-semibold tracking-widest uppercase mb-2">Full-Stack · AI Integration</div>
              <h3 className="text-2xl font-bold text-slate-100 mb-3">Portfolio & AI Agent Dashboard</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                A modern responsive developer portfolio and operational dashboard built with React, Vite, and Tailwind CSS, featuring modular card components.
              </p>
            </div>
            <div className="flex gap-4">
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">React</span>
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">Tailwind CSS</span>
              <span className="text-xs bg-navy-900 text-gold-400 px-3 py-1 rounded-full border border-slate-700">Vite</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-8 py-20 max-w-6xl mx-auto border-t border-slate-800">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-100">Experience & Leadership</h2>
          <p className="text-slate-400 mt-2">Professional roles and student leadership background</p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition">
            <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
              <h3 className="text-xl font-semibold text-slate-100">Virtual Assistant & Operations</h3>
              <span className="text-gold-400 text-sm font-medium">Effortless Help LLC</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Handling remote operational tasks, client outreach coordination, and digital workflow management with high precision and executive organization.
            </p>
          </div>

          <div className="bg-navy-800 p-8 rounded-xl border border-slate-800 hover:border-gold-400 transition">
            <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
              <h3 className="text-xl font-semibold text-slate-100">Technical Coordinator & Youth Lead</h3>
              <span className="text-gold-400 text-sm font-medium">Rotaract Club & Ideeza Club (ASTU)</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Led technical initiatives, community tech mentorship, and collaborative engineering projects while organizing student empowerment events.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-20 max-w-6xl mx-auto border-t border-slate-800 text-center">
        <h2 className="text-3xl font-bold text-slate-100 mb-4">Let's Connect</h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-8">
          I'm always open to discussing new projects, machine learning opportunities, or tech roles. Reach out and let's build something amazing together!
        </p>
        <a href="mailto:dagmawit@example.com" className="inline-block bg-gold-400 text-navy-900 font-semibold px-8 py-3 rounded-lg hover:bg-gold-500 transition">
          Get in Touch
        </a>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-slate-500 border-t border-slate-800/60">
        © 2026 Dagmawit Andargachew. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;