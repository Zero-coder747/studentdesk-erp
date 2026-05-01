import { useState } from "react";
import axios from "axios";

const MarkAttendance = () => {
  const [formData, setFormData] = useState({ studentEmail: "", subject: "Mathematics", status: "Present" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const { studentEmail, subject, status } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await axios.post("http://localhost:5000/api/attendance", formData);
      setMessage({ type: "success", text: "Attendance marked successfully!" });
      setFormData({ ...formData, studentEmail: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.msg || "Server error. Could not mark attendance." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto animate-fade-in-up">
      <div className="bg-[#111827] shadow-2xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Log Attendance</h2>
            <p className="text-gray-400 text-xs mt-0.5">Record daily student presence.</p>
          </div>
        </div>

        <div className="p-8">
          {message && (
            <div className={`p-4 rounded-lg mb-6 text-sm font-medium border ${message.type === "success" ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Student Account Email</label>
              <input type="email" name="studentEmail" value={studentEmail} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors" placeholder="e.g., student@test.com" required />
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Subject</label>
              <select name="subject" value={subject} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-3">Attendance Status</label>
              <div className="flex gap-4">
                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${status === "Present" ? "bg-green-500/10 border-green-500/50 text-green-400" : "bg-[#0f172a] border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                  <input type="radio" name="status" value="Present" checked={status === "Present"} onChange={onChange} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${status === "Present" ? "border-green-400" : "border-gray-500"}`}>
                    {status === "Present" && <div className="w-2 h-2 bg-green-400 rounded-full"></div>}
                  </div>
                  <span className="font-semibold text-sm">Present</span>
                </label>
                
                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${status === "Absent" ? "bg-red-500/10 border-red-500/50 text-red-400" : "bg-[#0f172a] border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                  <input type="radio" name="status" value="Absent" checked={status === "Absent"} onChange={onChange} className="hidden" />
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${status === "Absent" ? "border-red-400" : "border-gray-500"}`}>
                    {status === "Absent" && <div className="w-2 h-2 bg-red-400 rounded-full"></div>}
                  </div>
                  <span className="font-semibold text-sm">Absent</span>
                </label>
              </div>
            </div>

            <button type="submit" disabled={loading} className={`w-full text-white py-3 mt-4 rounded-lg font-bold shadow-lg transition-all ${loading ? "bg-gray-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"}`}>
              {loading ? "Saving Record..." : "Submit Attendance"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;