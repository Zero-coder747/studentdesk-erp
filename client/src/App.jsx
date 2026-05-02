import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing"; // <-- Import the new page
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import QnABoard from "./pages/QnABoard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Make the Landing page the absolute home route */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/qna" element={<QnABoard />} />
      </Routes>
    </Router>
  );
}

export default App;