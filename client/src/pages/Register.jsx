import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student", // Default role
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();
  const { name, email, password, role } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Assuming your backend has a registration route like /api/users or /api/auth/register
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      
      // Save token and jump to dashboard
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] flex items-center justify-center p-4 selection:bg-blue-500 selection:text-white">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        {/* Logo Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-3 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.4)] mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Create an Account</h2>
          <p className="text-gray-400 mt-2 text-sm">Join StudentDesk and manage your workspace.</p>
        </div>

        {/* Registration Form Card */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8 shadow-2xl">
          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            {/* Account Type Selector */}
            <div className="mb-6">
              <label className="block text-gray-400 text-sm font-medium mb-3">I am a...</label>
              <div className="flex gap-4">
                <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all ${role === "student" ? "bg-blue-500/10 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "bg-[#0f172a] border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                  <input type="radio" name="role" value="student" checked={role === "student"} onChange={onChange} className="hidden" />
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>
                  <span className="font-semibold text-sm">Student</span>
                </label>
                
                <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all ${role === "tutor" ? "bg-purple-500/10 border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(147,51,234,0.15)]" : "bg-[#0f172a] border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                  <input type="radio" name="role" value="tutor" checked={role === "tutor"} onChange={onChange} className="hidden" />
                  <svg className="w-6 h-6 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span className="font-semibold text-sm">Instructor</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Full Name</label>
              <input type="text" name="name" value={name} onChange={onChange} required className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Email Address</label>
              <input type="email" name="email" value={email} onChange={onChange} required className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors" placeholder="name@example.com" />
            </div>

            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1.5">Password</label>
              <input type="password" name="password" value={password} onChange={onChange} required minLength="6" className="w-full p-3 bg-[#0f172a] border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors" placeholder="••••••••" />
            </div>

            <button type="submit" disabled={loading} className={`w-full text-white py-3 mt-2 rounded-lg font-bold shadow-lg transition-all flex justify-center items-center gap-2 ${loading ? "bg-gray-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"}`}>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;