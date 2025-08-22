import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./Pages/Auth/Login";
import ForgotPassword from "./Pages/Auth/ForgotPassword";
import ResetLinkSent from "./Pages/Auth/ResetLink";
import SetNewPassword from "./Pages/Auth/SetNewPassword";
import Dashboard from "./Pages/Dashboard/Dashboard";
import ReportMgt from "./Pages/Dashboard/ReportMgt";
import Settings from "./Pages/Dashboard/Settings";
import UserMgt from "./Pages/Dashboard/UserMgt";
import DashboardLayout from "./components/layout/DashboardLayout";

const ProtectedRoute = ({ children }) => {
  const access =
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token");

  if (!access) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect / to /login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-link" element={<ResetLinkSent />} />
        <Route path="/set-new-password" element={<SetNewPassword />} />

        {/* Protected routes inside dashboard layout */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="//ReportMgt"
            element={
              <ProtectedRoute>
                <ReportMgt />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/UserMgt"
            element={
              <ProtectedRoute>
                <UserMgt />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
