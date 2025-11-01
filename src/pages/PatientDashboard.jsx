import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PatientDashboard.css";

function PatientDashboard({ patientName, onLogout, onStartPrediction }) {
  const navigate = useNavigate();
  const [profilePic, setProfilePic] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  const handleNewHealthCheck = () => {
    onStartPrediction();
  };

  const handleViewHistory = () => {
    alert("Viewing health history...");
  };

  const handleSendFeedback = () => {
    alert("Opening feedback form...");
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      {/* Header/Navbar */}
      <header className="dashboard-header">
        <div className="nav-container">
          <div className="logo" onClick={handleHomeClick}>
            <span className="logo-icon">❤️</span>
            <span className="logo-text">HEARTCARE</span>
          </div>
          <nav className="navigation">
            <a href="#dashboard" className="nav-link">DASHBOARD</a>
            <a href="#health" className="nav-link">HEALTH</a>
            <a href="#reports" className="nav-link">REPORTS</a>
            <button className="logout-btn-nav" onClick={onLogout}>LOGOUT</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-content">
          {/* Left Sidebar - Patient Profile */}
          <div className="profile-sidebar">
            <div className="profile-photo-section">
              <div className="profile-photo-container">
                <img
                  src={profilePic || "https://via.placeholder.com/150"}
                  alt="Profile"
                  className="profile-photo"
                />
                <label className="photo-upload-btn">
                  📷
                  <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                </label>
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="main-content">
            {/* Patient Info */}
            <div className="patient-info">
              <h1 className="patient-name">Welcome, {patientName || "Patient"}!</h1>
              <p className="patient-message">
                Take control of your heart health with our advanced monitoring and prediction system.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-section">
              <h2 className="section-title">Quick Actions</h2>
              <div className="action-buttons">
                <button className="action-btn health-check" onClick={handleNewHealthCheck}>
                  <div className="btn-icon">🫀</div>
                  <div className="btn-content">
                    <h3>New Health Check</h3>
                    <p>Start a comprehensive heart health assessment</p>
                  </div>
                </button>
                
                <button className="action-btn history" onClick={handleViewHistory}>
                  <div className="btn-icon">📊</div>
                  <div className="btn-content">
                    <h3>View History</h3>
                    <p>Review your previous health reports and trends</p>
                  </div>
                </button>
                
                <button className="action-btn feedback" onClick={handleSendFeedback}>
                  <div className="btn-icon">💬</div>
                  <div className="btn-content">
                    <h3>Send Feedback</h3>
                    <p>Share your experience and suggestions with us</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="recent-activity">
              <h2 className="section-title">Recent Activity</h2>
              <div className="activity-card">
                <p>No recent activity. Complete your first health check to see your progress here.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p>&copy; 2025 HeartCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default PatientDashboard;
