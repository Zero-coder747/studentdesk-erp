import { useState } from "react";
import axios from "axios";

const UploadNotes = () => {
  const [formData, setFormData] = useState({ title: "", subject: "Mathematics" });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const { title, subject } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  // Handling the actual physical file selection
  const onFileChange = (e) => setFile(e.target.files[0]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage({ type: "error", text: "Please select a file to upload." });
      return;
    }

    setLoading(true);
    setMessage(null);

    // When sending files, we MUST use FormData instead of a standard JSON object
    const uploadData = new FormData();
    uploadData.append("title", title);
    uploadData.append("subject", subject);
    uploadData.append("file", file);

    try {
      await axios.post("http://localhost:5000/api/resources", uploadData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setMessage({ type: "success", text: "Resource uploaded successfully!" });
      setFormData({ title: "", subject: "Mathematics" });
      setFile(null);
      
      // Reset the file input visually
      document.getElementById("fileInput").value = "";
    } catch (err) {
      setMessage({ type: "error", text: "Server error. Could not upload file." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto animate-fade-in-up">
      <div className="bg-[#111827] shadow-2xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Resource Center</h2>
            <p className="text-gray-400 text-xs mt-0.5">Upload PDFs and study materials securely.</p>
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
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Document Title</label>
              <input type="text" name="title" value={title} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors" placeholder="e.g., Chapter 4: Calculus Notes" required />
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Subject Category</label>
              <select name="subject" value={subject} onChange={onChange} className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none">
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English</option>
              </select>
            </div>

            <div className="relative">
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Select File (PDF, Word, Images)</label>
              <input 
                type="file" 
                id="fileInput"
                onChange={onFileChange} 
                className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-gray-400 focus:outline-none focus:border-purple-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500/10 file:text-purple-400 hover:file:bg-purple-500/20" 
                required 
              />
            </div>

            <button type="submit" disabled={loading} className={`w-full text-white py-3 mt-4 rounded-lg font-bold shadow-lg transition-all flex justify-center items-center gap-2 ${loading ? "bg-gray-700 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]"}`}>
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Uploading to Cloud...
                </>
              ) : "Upload Material"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadNotes;