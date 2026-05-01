import { useEffect, useState } from "react";
import axios from "axios";

const DownloadNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/resources");
        setNotes(res.data);
      } catch (err) {
        console.error("Error fetching notes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="w-full max-w-4xl animate-fade-in-up">
      <div className="bg-[#111827] shadow-xl border border-gray-800 rounded-2xl overflow-hidden">
        <div className="bg-[#1e293b] p-5 border-b border-gray-800 flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Study Materials</h2>
          </div>
        </div>

        <div className="p-8">
          {loading ? (
             <div className="text-center text-purple-400 py-10 font-semibold animate-pulse">Scanning Cloud Storage...</div>
          ) : notes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 px-4">
              <div className="bg-[#0f172a] p-5 rounded-full mb-5 border border-gray-800 shadow-[0_0_20px_rgba(147,51,234,0.1)]">
                <svg className="w-12 h-12 text-purple-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-300 mb-2">Vault Empty</h3>
              <p className="text-gray-500 text-center text-sm max-w-sm">No PDF notes or materials have been published by the instructor yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((note) => (
                <div key={note._id} className="bg-[#0f172a] border border-gray-800 rounded-xl p-5 hover:border-purple-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-white">{note.title}</h3>
                    <span className="bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs px-2.5 py-1 rounded-full font-bold tracking-wide uppercase">
                      {note.subject}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-5 font-mono">
                    Uploaded: {new Date(note.date).toLocaleDateString()}
                  </p>
                  <a
                    href={note.fileUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-2 w-full bg-[#1e293b] hover:bg-purple-600 text-white font-medium py-2.5 rounded-lg border border-gray-700 hover:border-purple-500 transition-all group-hover:shadow-[0_0_15px_rgba(147,51,234,0.3)]"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Download PDF
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DownloadNotes;