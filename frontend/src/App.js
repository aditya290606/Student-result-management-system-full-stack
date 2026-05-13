import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Admin from "./Admin.jsx";
import ProtectedRoute from "./ProtectedRoute";
import StudentLogin from "./StudentLogin.jsx";
import StudentDashboard from "./StudentDashboard.jsx";

// Protects student-only pages
function StudentRoute({ children }) {
  const token = localStorage.getItem("studentToken");
  return token ? children : <Navigate to="/student-login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-login" element={<StudentLogin />} />

        {/* Admin Protected Route */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* Student Protected Route */}
        <Route
          path="/student-dashboard"
          element={
            <StudentRoute>
              <StudentDashboard />
            </StudentRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;