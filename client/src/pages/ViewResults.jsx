import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const ViewResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        const studentId = decoded.user._id || decoded.user.id; 
        try {
          const res = await axios.get(`http://localhost:5000/api/results/${studentId}`);
          setResults(res.data);
        } catch (err) {
          console.error("Error fetching data:", err);
        }
      }
    };
    fetchResults();
  }, []);

  return (
    <div className="w-full max-w-4xl"> 
      <div className="bg-[#111827] shadow-xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
           <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
           </div>
           <h2 className="text-xl font-bold text-white">My Academic Results</h2>
        </div>
        
        <div className="p-0">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-4">
              <div className="bg-[#0f172a] p-5 rounded-full mb-5 border border-gray-800 shadow-[0_0_20px_rgba(8,145,178,0.1)]">
                <svg className="w-12 h-12 text-cyan-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-300 mb-2">Awaiting Grades</h3>
              <p className="text-gray-500 text-center text-sm max-w-sm">When your instructor finishes grading and uploads the scores, they will appear securely right here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0f172a]">
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Date</th>
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Subject</th>
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Marks Obtained</th>
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Total Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {results.map((result) => (
                    <tr key={result._id} className="hover:bg-[#1e293b]/50 transition-colors">
                      <td className="p-4 text-sm text-gray-400">{new Date(result.date).toLocaleDateString()}</td>
                      <td className="p-4 font-medium text-gray-200">{result.subject}</td>
                      <td className="p-4 font-bold text-cyan-400 text-lg">{result.marks}</td>
                      <td className="p-4 text-gray-500 text-sm">/ {result.totalMarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewResults;