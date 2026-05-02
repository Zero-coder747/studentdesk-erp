import { useState, useEffect } from "react";
import axios from "axios";

const QnABoard = ({ role }) => { 
  const [queries, setQueries] = useState([]);
  const [tutors, setTutors] = useState([]);
  const [newQuestion, setNewQuestion] = useState({ 
    studentName: "", 
    subject: "Mathematics", 
    instructor: "", 
    question: "" 
  });
  const [answerInput, setAnswerInput] = useState({});

  const fetchQueries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/queries");
      setQueries(res.data);
    } catch (err) {
      console.error("Error fetching queries", err);
    }
  };

  useEffect(() => {
    fetchQueries();
    
    // Fetch registered tutors dynamically
    const fetchTutors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/tutors");
        setTutors(res.data);
        if (res.data.length > 0) {
          setNewQuestion(prev => ({ ...prev, instructor: res.data[0].name }));
        }
      } catch (err) {
        console.error("Error fetching tutors");
      }
    };
    fetchTutors();
  }, []);

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/queries", newQuestion);
      setNewQuestion({ ...newQuestion, studentName: "", question: "" }); // Keep subject and instructor selection
      fetchQueries();
    } catch (err) {
      console.error("Error posting question");
    }
  };

  const handleAnswerSubmit = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/queries/${id}`, { answer: answerInput[id] });
      setAnswerInput({ ...answerInput, [id]: "" });
      fetchQueries();
    } catch (err) {
      console.error("Error posting answer");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${role === "student" ? "bg-blue-500/10 text-blue-400" : "bg-pink-500/10 text-pink-400"}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
        </div>
        <h2 className="text-2xl font-bold text-white">Class Q&A Board</h2>
      </div>

      {role === "student" && (
        <form onSubmit={handleAskQuestion} className="bg-[#111827] p-6 rounded-2xl border border-gray-800 mb-8 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input type="text" placeholder="Your Name" value={newQuestion.studentName} onChange={(e) => setNewQuestion({...newQuestion, studentName: e.target.value})} required className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:border-blue-500 outline-none" />
            <select value={newQuestion.subject} onChange={(e) => setNewQuestion({...newQuestion, subject: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:border-blue-500 outline-none">
              <option>Mathematics</option>
              <option>Science</option>
              <option>Computer Science</option>
            </select>
            <select value={newQuestion.instructor} onChange={(e) => setNewQuestion({...newQuestion, instructor: e.target.value})} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:border-blue-500 outline-none">
              {tutors.map((tutor) => (
                <option key={tutor._id} value={tutor.name}>{tutor.name}</option>
              ))}
            </select>
          </div>
          <textarea placeholder="What are you struggling with?" value={newQuestion.question} onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})} required rows="3" className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:border-blue-500 outline-none mb-4"></textarea>
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]">Post Question</button>
        </form>
      )}

      <div className="space-y-4">
        {queries.map((q) => (
          <div key={q._id} className="bg-[#111827] border border-gray-800 rounded-2xl p-6 shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{q.subject}</span>
                <h3 className="text-lg font-semibold text-white mt-1">"{q.question}"</h3>
                <p className="text-sm text-gray-400 mt-1">— Asked by {q.studentName} for {q.instructor}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${q.status === "Answered" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"}`}>
                {q.status}
              </span>
            </div>
            {q.status === "Answered" ? (
              <div className="mt-4 bg-[#0f172a] p-4 rounded-xl border border-gray-700/50 relative">
                <div className="absolute -left-2 top-4 w-1 h-8 bg-green-500 rounded-full"></div>
                <p className="text-sm text-gray-300 ml-2"><span className="text-green-400 font-bold mr-2">{q.instructor}:</span>{q.answer}</p>
              </div>
            ) : (
              role === "tutor" && (
                <div className="mt-4 flex gap-3">
                  <input type="text" placeholder="Type your answer to the student..." value={answerInput[q._id] || ""} onChange={(e) => setAnswerInput({...answerInput, [q._id]: e.target.value})} className="flex-1 p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:border-pink-500 outline-none text-sm" />
                  <button onClick={() => handleAnswerSubmit(q._id)} className="bg-pink-600 hover:bg-pink-500 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-[0_0_15px_rgba(219,39,119,0.3)]">Reply</button>
                </div>
              )
            )}
          </div>
        ))}
        {queries.length === 0 && <p className="text-center text-gray-500 mt-8">No questions asked yet. The board is clear!</p>}
      </div>
    </div>
  );
};

export default QnABoard;