import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const ViewAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        const studentId = decoded.user._id || decoded.user.id;
        try {
          const res = await axios.get(`http://localhost:5000/api/attendance/${studentId}`);
          setAttendanceRecords(res.data);
        } catch (err) {
          console.error("Error fetching attendance:", err);
        }
      }
    };
    fetchAttendance();
  }, []);

  return (
    <div className="w-full max-w-4xl animate-fade-in-up"> 
      <div className="bg-[#111827] shadow-xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Attendance Log</h2>
          </div>
        </div>
        
        <div className="p-0">
          {attendanceRecords.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-4">
              <div className="bg-[#0f172a] p-5 rounded-full mb-5 border border-gray-800 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                <svg className="w-12 h-12 text-blue-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-300 mb-2">No Records Found</h3>
              <p className="text-gray-500 text-center text-sm max-w-sm">Your instructor has not logged your attendance yet. Check back later after class!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0f172a]">
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Date</th>
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Subject</th>
                    <th className="border-b border-gray-800 p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {attendanceRecords.map((record) => (
                    <tr key={record._id} className="hover:bg-[#1e293b]/50 transition-colors">
                      <td className="p-4 text-sm text-gray-400">{new Date(record.date).toLocaleDateString()}</td>
                      <td className="p-4 font-medium text-gray-200">{record.subject}</td>
                      <td className="p-4 font-bold">
                        <span className={`px-3 py-1 rounded-full text-xs border ${
                          record.status.toLowerCase() === 'present' 
                            ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {record.status}
                        </span>
                      </td>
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

export default ViewAttendance;