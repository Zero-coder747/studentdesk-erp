import { useState } from "react";
import axios from "axios";

const UploadMarks = () => {
  const [formData, setFormData] = useState({ studentEmail: "", subject: "Mathematics", marks: "", totalMarks: "100" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const { studentEmail, subject, marks, totalMarks } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await axios.post("http://localhost:5000/api/results", formData);
      setMessage({ type: "success", text: "Marks uploaded successfully!" });
      setFormData({ ...formData, studentEmail: "", marks: "" });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.msg || "Server error. Could not upload marks." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto animate-fade-in-up">
      <div className="bg-[#111827] shadow-2xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Upload Exam Marks</h2>
            <p className="text-gray-400 text-xs mt-0.5">Distribute grades directly to student portals.</p>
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
              <input type="email" name="studentEmail" value={studentEmail} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="e.g., student@test.com" required />
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Subject</label>
              <select name="subject" value={subject} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none">
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm font-medium mb-1.5">Marks Obtained</label>
                <input type="number" name="marks" value={marks} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="e.g., 85" required />
              </div>
              <div>
                <label className="block text-gray-400 text-sm font-medium mb-1.5">Total Marks</label>
                <input type="number" name="totalMarks" value={totalMarks} onChange={onChange} className="w-full p-3 bg-[#1e293b] border border-gray-700 rounded-lg text-gray-400 focus:outline-none cursor-not-allowed" readOnly />
              </div>
            </div>

            <button type="submit" disabled={loading} className={`w-full text-white py-3 mt-4 rounded-lg font-bold shadow-lg transition-all ${loading ? "bg-gray-700 cursor-not-allowed" : "bg-cyan-600 hover:bg-cyan-500 hover:shadow-[0_0_20px_rgba(8,145,178,0.4)]"}`}>
              {loading ? "Uploading Data..." : "Submit Grades"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadMarks;