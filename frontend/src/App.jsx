
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, Link } from "react-router-dom";
import { LayoutDashboard, Users, Plus, X, ArrowLeft, UserRound, LogOut } from "lucide-react";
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
      const response = await api.post("/auth/login", { email, password });
      onLogin(response.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login. Please try again.");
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
          <h1>Manage your real estate business with confidence.</h1>
          <p>Your centralized workspace to manage properties, projects, customers and business operations.</p>
          <div className="login-features">
            <div>Property Management</div>
            <div>Business Analytics</div>
            <div>Centralized Operations</div>
          </div>
        </div>
        <div className="left-footer">© 2026 Kaumodaki Real Estate Management System</div>
      </div>
      <div className="login-right">
        <div className="login-card">
          <div className="mobile-brand">
            <div className="brand-icon">R</div>
            <span>Kaumodaki REAL ESTATE</span>
          </div>
          <span className="form-label">WELCOME BACK</span>
          <h2>User Login</h2>
          <p className="form-description">Enter your credentials to access your dashboard.</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" type="email" placeholder="admin@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
            </div>
            <div className="forgot-row">
              <button type="button" className="forgot-link" onClick={() => alert("Forgot Password functionality will be added later.")}>Forgot Password?</button>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="login-button" disabled={loading}>{loading ? "Signing In..." : "Sign In"}</button>
          </form>
          <p className="secure-note">Secure account access</p>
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
        <Link to="/dashboard" className="sidebar-link active">
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        {user.role === "admin" && (
          <Link to="/users" className="sidebar-link">
            <Users size={18} /> User Management
          </Link>
        )}
        <div className="sidebar-section">ACCOUNT</div>
        <div className="sidebar-link">
          <UserRound size={18} /> Profile
        </div>
        <button className="sidebar-logout" onClick={onLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to your administration panel.</p>
          </div>
          <div className="admin-profile">
            <div className="admin-avatar">{user.name?.charAt(0).toUpperCase()}</div>
            <div>
              <strong>{user.name}</strong>
              <small>{user.role?.toUpperCase()}</small>
            </div>
          </div>
        </header>
        <section className="dashboard-welcome">
          <span>{user.role?.toUpperCase()} OVERVIEW</span>
          <h1>Welcome back, {user.name}!</h1>
          <p>Your Real Estate Management System is ready. Start managing your business from one place.</p>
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
          <p>Your business analytics, property statistics, sales reports and recent activities will appear here.</p>
        </section>
      </main>
    </div>
  );
}

function UsersPage({ onLogout }) {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const response = await api.post("/users", { name, email, password, role });
      setMessage(response.data.message);
      setName("");
      setEmail("");
      setPassword("");
      setRole("employee");
      setShowForm(false);
      await fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create user.");
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    setMessage("");
    setError("");
  };

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <div className="brand-icon">R</div>
          <span>Kaumodaki REAL ESTATE</span>
        </div>
        <div className="sidebar-section">MAIN MENU</div>
        <Link to="/dashboard" className="sidebar-link">
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to="/users" className="sidebar-link active">
          <Users size={18} /> User Management
        </Link>
        <div className="sidebar-section">ACCOUNT</div>
        <div className="sidebar-link">
          <UserRound size={18} /> Profile
        </div>
        <button className="sidebar-logout" onClick={onLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>User Management</h2>
            <p>Manage your managers and employees.</p>
          </div>
          <div className="users-header">
            <div>
              <h2>User Management</h2>
              <p>Manage your team members and their access.</p>
            </div>

            <button
              type="button"
              className="add-user-button"
              onClick={toggleForm}
            >
              {showForm ? <X size={18} /> : <Plus size={18} />}
              {showForm ? "Close Form" : "Add User"}
            </button>
          </div>
        </header>
        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}
        {showForm && (
          <section className="dashboard-placeholder">
            <h3>Add New User</h3>
            <p>Enter user details and assign a role.</p>
            <form onSubmit={handleCreateUser}>
              <div className="input-group">
                <label htmlFor="new-name">Full Name</label>
                <input id="new-name" type="text" placeholder="Enter full name" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="input-group">
                <label htmlFor="new-email">Email Address</label>
                <input id="new-email" type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="input-group">
                <label htmlFor="new-password">Password</label>
                <input id="new-password" type="password" placeholder="Minimum 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
              </div>
              <div className="input-group">
                <label htmlFor="new-role">Assign Role</label>
                <select id="new-role" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                </select>
              </div>
              <button type="submit" className="login-button" disabled={loading}>
                {loading ? "Creating User..." : "Create User"}
              </button>
            </form>
          </section>
        )}
        <section className="dashboard-placeholder">
          <h3>All Users ({users.length})</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th align="left">Name</th>
                  <th align="left">Email</th>
                  <th align="left">Role</th>
                  <th align="left">Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.role}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="4">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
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
        const response = await api.get("/auth/me");
        setUser(response.data.user);
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error("Authentication check failed:", error.response?.data?.message || error.message);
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
    return <div className="loading-screen">Checking authentication...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage onLogin={setUser} />} />
      <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
      <Route path="/users" element={user?.role === "admin" ? <UsersPage onLogout={handleLogout} /> : <Navigate to={user ? "/dashboard" : "/login"} replace />} />
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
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
