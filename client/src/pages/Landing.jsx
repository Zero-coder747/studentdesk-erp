import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white font-sans selection:bg-blue-500 selection:text-white">
      
      {/* 1. PREMIUM NAVBAR (Screenshot 1 Inspiration) */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 bg-[#0a0f1c]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
          </div>
          <span className="text-2xl font-bold tracking-wide">StudentDesk</span>
        </div>
        <div className="hidden md:flex gap-8 text-gray-300 font-medium">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#about" className="hover:text-white transition">Solutions</a>
          <a href="#contact" className="hover:text-white transition">Support</a>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="bg-[#1e293b] hover:bg-[#334155] border border-gray-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
          Login / Sign up
        </button>
      </nav>

      {/* 2. HERO SECTION & GRID (Screenshot 2 Inspiration) */}
      <header className="relative px-8 pt-24 pb-20 max-w-7xl mx-auto overflow-hidden">
        {/* Background glowing orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Your intelligent, safe and <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">smart teaching assistant</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-xl">
              Turn every student into an active participant. Manage attendance, distribute study materials, and track academic growth seamlessly in one powerful dashboard.
            </p>
            <button 
              onClick={() => navigate('/login')}
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all transform hover:scale-105"
            >
              Get Started for Free
            </button>
          </div>

          {/* Feature Grid mimicking the EduAI grid */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-xl hover:border-blue-500/50 transition cursor-default group">
              <div className="w-10 h-10 rounded bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="font-semibold text-lg">Smart Attendance</h3>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-xl hover:border-cyan-500/50 transition cursor-default group">
              <div className="w-10 h-10 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="font-semibold text-lg">Exam Results</h3>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-xl hover:border-purple-500/50 transition cursor-default group">
              <div className="w-10 h-10 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              </div>
              <h3 className="font-semibold text-lg">PDF Resources</h3>
            </div>
            <div className="bg-[#111827] border border-gray-800 p-5 rounded-xl hover:border-green-500/50 transition cursor-default group">
              <div className="w-10 h-10 rounded bg-green-500/10 text-green-400 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="font-semibold text-lg">Profit Calculator</h3>
            </div>
          </div>
        </div>
      </header>

      {/* 3. SHOWCASE SECTION (Screenshot 4 & 5 Inspiration) */}
      <section className="bg-[#0f172a] py-20 border-t border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">The Most Powerful All-in-One <br/> ERP for Tutors</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-cyan-400 rounded"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-[#1e293b] rounded-2xl p-6 border border-gray-700">
                <div className="h-40 bg-[#0f172a] rounded-xl mb-6 flex items-center justify-center border border-gray-800">
                   <svg className="w-16 h-16 text-blue-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Resource Import</h3>
                <p className="text-gray-400 text-sm">Upload study notes, PDFs, and assignments directly to your students' dashboard instantly.</p>
             </div>
             <div className="bg-[#1e293b] rounded-2xl p-6 border border-gray-700">
                <div className="h-40 bg-[#0f172a] rounded-xl mb-6 flex items-center justify-center border border-gray-800">
                   <svg className="w-16 h-16 text-cyan-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Student Response System</h3>
                <p className="text-gray-400 text-sm">Instant understanding insights with real-time exam mark tracking and beautiful grading tables.</p>
             </div>
             <div className="bg-[#1e293b] rounded-2xl p-6 border border-gray-700">
                <div className="h-40 bg-[#0f172a] rounded-xl mb-6 flex items-center justify-center border border-gray-800">
                   <svg className="w-16 h-16 text-green-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Financial Tools</h3>
                <p className="text-gray-400 text-sm">Built-in calculator to track your true monthly earnings after factoring in daily travel expenses.</p>
             </div>
          </div>
        </div>
      </section>

      {/* 4. FOOTER (Screenshot 6 Inspiration) */}
      <footer className="bg-black pt-16 pb-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-gray-800 pb-16">
            <div>
              <h4 className="text-lg font-semibold mb-6">Company</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition">About Us</li>
                <li className="hover:text-white cursor-pointer transition">Events</li>
                <li className="hover:text-white cursor-pointer transition">Careers</li>
                <li className="hover:text-white cursor-pointer transition">Privacy policy</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-6">Resources</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition">Technical Blog</li>
                <li className="hover:text-white cursor-pointer transition">Product Policy</li>
                <li className="hover:text-white cursor-pointer transition">Brochure</li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <div className="grid grid-cols-2 gap-8 text-gray-400 text-sm">
                <div>
                  <p className="font-bold text-white mb-2">Headquarters</p>
                  <p>Lucknow, Uttar Pradesh</p>
                  <p>India - 226001</p>
                </div>
                <div>
                  <p className="font-bold text-white mb-2">E-mail</p>
                  <p className="hover:text-white cursor-pointer transition">support@studentdesk.com</p>
                  <p className="font-bold text-white mt-4 mb-2">Phone</p>
                  <p>+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /></svg>
              <span className="font-bold text-white tracking-wide text-base">StudentDesk</span>
            </div>
            <p>©Copyright 2026, StudentDesk Technologies Pvt. Ltd.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              {/* Dummy Social Icons */}
              <div className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 transition cursor-pointer"></div>
              <div className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 transition cursor-pointer"></div>
              <div className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 transition cursor-pointer"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;