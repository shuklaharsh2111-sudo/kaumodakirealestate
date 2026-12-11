
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";

import api from "./services/api";
import "./App.css";

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      onLogin(response.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">KR</div>
          <span>Kaumodaki REAL ESTATE</span>
        </div>

        <div className="login-content">
          <span className="welcome-tag">ADMINISTRATOR PORTAL</span>

          <h1>
            Manage your real estate business with confidence.
          </h1>

          <p>
            Your centralized workspace to manage properties,
            projects, customers and business operations.
          </p>

          <div className="login-features">
            <div>✓ Property Management</div>
            <div>✓ Business Analytics</div>
            <div>✓ Centralized Operations</div>
          </div>
        </div>

        <div className="left-footer">
          © 2026 Kaumodaki Real Estate Management System
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon">R</div>
            <span>Kaumodaki REAL ESTATE</span>
          </div>

          <span className="form-label">WELCOME BACK</span>

          <h2>User Login</h2>

          <p className="form-description">
            Enter your credentials to access your dashboard.
          </p>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="forgot-row">
              <button
                type="button"
                className="forgot-link"
                onClick={() =>
                  alert("Forgot Password functionality will be added later.")
                }
              >
                Forgot Password?
              </button>
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="secure-note">
            Secure administrator access
          </p>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <div className="brand-icon">R</div>
          <span>Kaumodaki REAL ESTATE</span>
        </div>

        <div className="sidebar-section">MAIN MENU</div>

        <div className="sidebar-link active">
          <span>▦</span> Dashboard
        </div>

        <div className="sidebar-section">ACCOUNT</div>

        <div className="sidebar-link">
          <span>◉</span> Admin Profile
        </div>

        <button
          className="sidebar-logout"
          onClick={onLogout}
        >
          <span>↪</span> Logout
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to your administration panel.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name}</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <section className="dashboard-welcome">
          <span>ADMIN OVERVIEW</span>
          <h1>Welcome back, {user.name}!</h1>
          <p>
            Your Real Estate Management System is ready.
            Start managing your business from one place.
          </p>
        </section>

        <section className="dashboard-cards">
          <div className="dashboard-card">
            <span>Total Properties</span>
            <h2>--</h2>
            <small>Coming soon</small>
          </div>

          <div className="dashboard-card">
            <span>Total Projects</span>
            <h2>--</h2>
            <small>Coming soon</small>
          </div>

          <div className="dashboard-card">
            <span>Total Customers</span>
            <h2>--</h2>
            <small>Coming soon</small>
          </div>

          <div className="dashboard-card">
            <span>Total Leads</span>
            <h2>--</h2>
            <small>Coming soon</small>
          </div>
        </section>

        <section className="dashboard-placeholder">
          <h3>Dashboard Overview</h3>
          <p>
            Your business analytics, property statistics,
            sales reports and recent activities will appear here.
          </p>
        </section>
      </main>
    </div>
  );
}

function AppRoutes() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);


useEffect(() => {
  const checkLogin = async () => {
    try {
      const response = await api.get("/auth/login");
      setUser(response.data.user);
    } catch (error) {
      if (error.response?.status !== 401) {
        console.error(
          "Authentication check failed:",
          error.response?.data?.message || error.message
        );
      }

      setUser(null);
    } finally {
      setCheckingAuth(false);
    }
  };

  checkLogin();
}, []);


  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  if (checkingAuth) {
    return (
      <div className="loading-screen">
        Checking authentication...
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user
            ? <Navigate to="/dashboard" replace />
            : <LoginPage onLogin={setUser} />
        }
      />

      <Route
        path="/dashboard"
        element={
          user
            ? <Dashboard user={user} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="*"
        element={
          <Navigate
            to={user ? "/dashboard" : "/login"}
            replace
          />
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
