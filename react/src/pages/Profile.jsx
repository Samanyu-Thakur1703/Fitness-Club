import { useCallback, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CopyIcon, DownloadIcon, LogoutIcon } from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import { readStore } from "../services/storage";
import "../styles/forms.css";
import "../styles/pages/profile.css";

// Sample numbers shown on the dashboard (not real tracking data).
const metrics = [
  { value: "18", label: "Workouts Done" },
  { value: "6 Days", label: "Active Streak" },
  { value: "14,200", label: "Calories Burned" },
  { value: "82.5 kg", label: "Target: 80 kg" },
];

// "Alex Morgan" -> "AM", "Alex" -> "AL"
function getInitials(name) {
  const parts = (name || "Athlete").trim().split(/\s+/);
  return parts.length > 1
    ? (parts[0][0] + parts.at(-1)[0]).toUpperCase()
    : parts[0].slice(0, 2).toUpperCase();
}

// Every saved account, without the password fields.
function readPublicAccounts() {
  try {
    return readStore().users.map(
      ({ passwordHash, passwordSalt, passwordAlgorithm, ...account }) =>
        account,
    );
  } catch {
    return [];
  }
}

function GuestWarning() {
  return (
    <section id="guestSection" className="guest-warning">
      <h2>ATHLETE ACCESS REQUIRED</h2>
      <p>
        You need to be signed in to view your athlete dashboard and training
        metrics.
      </p>
      <div className="guest-warning-actions">
        <Link to="/login" className="form-submit-btn guest-btn">
          SIGN IN
        </Link>
        <Link to="/register" className="db-btn guest-btn">
          CREATE ACCOUNT
        </Link>
      </div>
    </section>
  );
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [accounts] = useState(readPublicAccounts);
  const formattedJson = useMemo(
    () => JSON.stringify({ users: accounts }, null, 2),
    [accounts],
  );

  const handleLogout = useCallback(async () => {
    if (!window.confirm("Are you sure you want to sign out?")) return;
    try {
      await logout();
      navigate("/home");
    } catch (error) {
      window.alert(error.message);
    }
  }, [logout, navigate]);

  const downloadJson = useCallback(() => {
    const url = URL.createObjectURL(
      new Blob([formattedJson], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [formattedJson]);

  const copyJson = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      window.alert("Database JSON copied to clipboard!");
    } catch {
      window.alert("Failed to copy. Please manually select the code box.");
    }
  }, [formattedJson]);

  return (
    <>
      <main className="profile-page">
        <div className="profile-container">
          {!user ? (
            <GuestWarning />
          ) : (
            <div id="authSection" className="profile-dashboard">
              {/* Name, email and action buttons */}
              <section className="profile-header-card">
                <div className="profile-user-summary">
                  <div id="profileAvatar" className="profile-avatar">
                    {getInitials(user.name)}
                  </div>
                  <div className="profile-user-details">
                    <div className="profile-name-row">
                      <h1 id="profileName">{user.name || "Athlete"}</h1>
                      <span className="profile-badge">PRO ATHLETE</span>
                    </div>
                    <p id="profileEmail" className="profile-email">
                      {user.email}
                    </p>
                    <p className="profile-meta">
                      <span>
                        Member Since:{" "}
                        <strong id="profileMemberSince" className="text-gold">
                          {user.memberSince}
                        </strong>
                      </span>{" "}
                      •{" "}
                      <span>
                        Account ID:{" "}
                        <code id="profileAccountId" className="text-teal">
                          {user.id}
                        </code>
                      </span>
                    </p>
                  </div>
                </div>
                <div className="profile-actions-bar">
                  <button
                    id="logoutProfileBtn"
                    className="btn-danger-outline"
                    type="button"
                    onClick={handleLogout}
                  >
                    <LogoutIcon />
                    <span>SIGN OUT</span>
                  </button>
                  <Link to="/home#programs" className="db-btn">
                    EXPLORE PROGRAMS
                  </Link>
                  <Link to="/contact" className="db-btn">
                    CONTACT COACH
                  </Link>
                </div>
              </section>

              {/* Metrics */}
              <section className="profile-card">
                <div className="profile-card-header">
                  <h2>Athlete Metrics & Progress</h2>
                  <span className="profile-badge">OCTOBER 2026</span>
                </div>
                <div className="metrics-strip">
                  {metrics.map((metric) => (
                    <div className="metric-box" key={metric.label}>
                      <span className="metric-val">{metric.value}</span>
                      <span className="metric-lbl">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Program + next session */}
              <div className="profile-grid">
                <section className="profile-card">
                  <div className="profile-card-header">
                    <h2>Enrolled Training Program</h2>
                  </div>
                  <div className="profile-card-body">
                    <h3 className="enrolled-title">
                      STRENGTH & HYPERTROPHY — PHASE 2
                    </h3>
                    <p className="muted-text">
                      Focused on compound lifts, progressive overload, and
                      high-intensity power development. Includes personalized
                      coach check-ins and nutrition tracking.
                    </p>
                    <div className="badge-row">
                      <span className="db-badge">Coach: Marcus Vance</span>
                      <span className="db-badge">Schedule: 5 Days / Week</span>
                      <span className="db-badge">Tier: VIP Elite</span>
                    </div>
                  </div>
                </section>
                <section className="profile-card">
                  <div className="profile-card-header">
                    <h2>Next Coaching Session</h2>
                  </div>
                  <div className="profile-card-body">
                    <div className="session-box">
                      <strong className="session-time">
                        Tomorrow, 07:00 AM
                      </strong>
                      <span className="session-title">
                        Heavy Deadlift & Posterior Chain Focus
                      </span>
                      <span className="session-place">
                        Platform 3 • With Lead Coach Marcus
                      </span>
                    </div>
                    <Link to="/contact" className="db-btn reschedule-btn">
                      RESCHEDULE SESSION
                    </Link>
                  </div>
                </section>
              </div>

              {/* Local "database" viewer */}
              <section className="profile-card db-card">
                <div className="db-toolbar">
                  <div>
                    <h2 className="db-title">
                      CLIENT-SIDE JSON DATABASE INSPECTOR
                    </h2>
                    <p className="db-subtitle">
                      Backing store:{" "}
                      <code className="text-teal">
                        localStorage.getItem('vybe-users')
                      </code>
                      . Updated instantly on registration!
                    </p>
                  </div>
                  <div className="db-actions">
                    <button
                      id="downloadJsonBtn"
                      className="db-btn db-btn-primary"
                      type="button"
                      title="Download the live users.json file to your disk"
                      onClick={downloadJson}
                    >
                      <DownloadIcon />
                      <span>DOWNLOAD USERS.JSON</span>
                    </button>
                    <button
                      id="copyJsonBtn"
                      className="db-btn"
                      type="button"
                      title="Copy raw JSON to clipboard"
                      onClick={copyJson}
                    >
                      <CopyIcon />
                      <span>COPY JSON</span>
                    </button>
                  </div>
                </div>
                <div className="badge-row">
                  <span className="db-badge">
                    Accounts Count:{" "}
                    <strong id="dbAccountCount">{accounts.length}</strong>
                  </span>
                  <span className="db-badge">
                    Active Session Key:{" "}
                    <strong id="dbSessionKey">{user.id}</strong>
                  </span>
                </div>
                <pre className="json-code-box">
                  <code id="jsonViewer">{formattedJson}</code>
                </pre>
              </section>
            </div>
          )}
        </div>
      </main>
      <p className="demo-note">
        Demo only: training metrics are sample data. Accounts are stored on this
        device. The inspector omits password hashes and salts.
      </p>
    </>
  );
}
