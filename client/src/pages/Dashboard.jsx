import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import UploadNotes from "./UploadNotes";
import MarkAttendance from "./MarkAttendance";
import UploadMarks from "./UploadMarks"; 
import ProfitCalculator from "./ProfitCalculator";
import ViewAttendance from "./ViewAttendance";
import ViewResults from "./ViewResults";
import DownloadNotes from "./DownloadNotes";
import QnABoard from "./QnABoard"; // Properly imported

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState("home");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    else {
      try {
        setUser(jwtDecode(token).user);
      } catch (err) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <div className="min-h-screen bg-[#0a0f1c] flex justify-center items-center text-xl font-semibold text-blue-400">Loading Workspace...</div>;

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white font-sans selection:bg-blue-500 selection:text-white pb-12">
      {/* PREMIUM DARK NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-800 bg-[#0a0f1c]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveView("home")}>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
          </div>
          <span className="text-xl font-bold tracking-wide">StudentDesk</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-[#111827] py-1.5 px-4 rounded-full border border-gray-800">
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.role}`} alt="avatar" className="w-7 h-7 rounded-full bg-blue-900/50" />
            <span className="hidden md:block font-medium tracking-wide capitalize text-sm text-gray-300">Workspace: {user.role}</span>
          </div>
          <button onClick={handleLogout} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-2 rounded-full transition-all text-sm font-bold flex items-center gap-2">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
             Logout
          </button>
        </div>
      </nav>

      <div className="p-8 max-w-7xl mx-auto">
        {/* DARK MODE HERO BANNER */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 mb-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-500/5 opacity-50 group-hover:opacity-100 transition duration-700"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              {user.role === 'tutor' ? 'Instructor Command Center' : 'Student Portal'}
            </h2>
            <p className="text-gray-400 text-sm max-w-xl">
              {user.role === 'tutor' ? "Manage attendance, distribute resources, and analyze financials securely." : "Access your grades, download study materials, and track your attendance history."}
            </p>
          </div>
          <svg className="absolute right-0 top-0 h-full w-1/3 opacity-5 text-blue-500 transform translate-x-1/4" fill="currentColor" viewBox="0 0 100 100"><polygon points="50,0 100,0 100,100 0,100" /></svg>
        </div>

        {/* DYNAMIC TAB NAVIGATION */}
        <div className="mb-8 flex flex-wrap gap-3 border-b border-gray-800 pb-4">
          <button onClick={() => setActiveView("home")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "home" ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Overview</button>
          
          {user.role === "tutor" ? (
            <>
              <button onClick={() => setActiveView("attendance")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "attendance" ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Attendance</button>
              <button onClick={() => setActiveView("results")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "results" ? "bg-cyan-600 text-white shadow-[0_0_15px_rgba(8,145,178,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Upload Marks</button>
              <button onClick={() => setActiveView("upload")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "upload" ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Resources</button>
              <button onClick={() => setActiveView("financials")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "financials" ? "bg-green-600 text-white shadow-[0_0_15px_rgba(22,163,74,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Financials</button>
              <button onClick={() => setActiveView("qna")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "qna" ? "bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Q&A Board</button>
            </>
          ) : (
            <>
              <button onClick={() => setActiveView("student-attendance")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "student-attendance" ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>My Attendance</button>
              <button onClick={() => setActiveView("student-results")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "student-results" ? "bg-cyan-600 text-white shadow-[0_0_15px_rgba(8,145,178,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>My Results</button>
              <button onClick={() => setActiveView("student-notes")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "student-notes" ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Study Materials</button>
              <button onClick={() => setActiveView("qna")} className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm ${activeView === "qna" ? "bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.4)]" : "bg-[#111827] text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"}`}>Q&A Board</button>
            </>
          )}
        </div>

        {/* HOME OVERVIEW CARDS */}
        {activeView === "home" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div onClick={() => setActiveView(user.role === 'tutor' ? "attendance" : "student-attendance")} className="bg-[#111827] p-6 rounded-xl border border-gray-800 hover:border-blue-500/50 transition cursor-pointer group">
               <div className="w-10 h-10 rounded bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
               <h3 className="text-lg font-bold text-white mb-1">Attendance</h3>
               <p className="text-gray-500 text-sm">View or mark daily presence.</p>
            </div>
            <div onClick={() => setActiveView(user.role === 'tutor' ? "results" : "student-results")} className="bg-[#111827] p-6 rounded-xl border border-gray-800 hover:border-cyan-500/50 transition cursor-pointer group">
               <div className="w-10 h-10 rounded bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg></div>
               <h3 className="text-lg font-bold text-white mb-1">Academics</h3>
               <p className="text-gray-500 text-sm">Manage examination scores.</p>
            </div>
            <div onClick={() => setActiveView(user.role === 'tutor' ? "upload" : "student-notes")} className="bg-[#111827] p-6 rounded-xl border border-gray-800 hover:border-purple-500/50 transition cursor-pointer group">
               <div className="w-10 h-10 rounded bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg></div>
               <h3 className="text-lg font-bold text-white mb-1">Resources</h3>
               <p className="text-gray-500 text-sm">Access PDF notes & files.</p>
            </div>
            {user.role === "tutor" && (
              <div onClick={() => setActiveView("financials")} className="bg-[#111827] p-6 rounded-xl border border-gray-800 hover:border-green-500/50 transition cursor-pointer group">
                 <div className="w-10 h-10 rounded bg-green-500/10 text-green-400 flex items-center justify-center mb-4 group-hover:scale-110 transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                 <h3 className="text-lg font-bold text-white mb-1">Financials</h3>
                 <p className="text-gray-500 text-sm">Calculate true net profit.</p>
              </div>
            )}
            
            {/* NEW Q&A BOARD CARD */}
            <div onClick={() => setActiveView("qna")} className="bg-[#111827] p-6 rounded-xl border border-gray-800 hover:border-pink-500/50 transition cursor-pointer group">
               <div className="w-10 h-10 rounded bg-pink-500/10 text-pink-400 flex items-center justify-center mb-4 group-hover:scale-110 transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg></div>
               <h3 className="text-lg font-bold text-white mb-1">Q&A Board</h3>
               <p className="text-gray-500 text-sm">Ask and answer questions.</p>
            </div>
            
          </div>
        )}

        {/* MODULE ROUTING */}
        {activeView === "attendance" && <MarkAttendance />}
        {activeView === "results" && <UploadMarks />}
        {activeView === "upload" && <UploadNotes />}
        {activeView === "financials" && <ProfitCalculator />}
        {activeView === "student-attendance" && <ViewAttendance />}
        {activeView === "student-results" && <ViewResults />}
        {activeView === "student-notes" && <DownloadNotes />}
        {activeView === "qna" && <QnABoard role={user.role} />}
      </div>
    </div>
  );
};

export default Dashboard;