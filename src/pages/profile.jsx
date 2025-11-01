import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './profile.css';

const Profile = ({ patientName, userProfile, onLogout, onProfileUpdate }) => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    fullName: userProfile.firstName && userProfile.lastName ? 
      `${userProfile.firstName} ${userProfile.lastName}` : 
      patientName || 'Jimi',
    email: userProfile.email || 'jimi@example.com',
    contact: userProfile.contact || '9813526402',
    address: userProfile.address || 'Jhamsikhel'
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = () => {
    if (isEditing) {
      // Save the profile data
      const [firstName, lastName] = profileData.fullName.split(' ');
      onProfileUpdate({
        firstName: firstName || '',
        lastName: lastName || '',
        email: profileData.email,
        contact: profileData.contact,
        address: profileData.address
      });
      alert('Profile updated successfully!');
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleLogout = () => {
    onLogout();
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <div className="profile-container">
      {/* Header/Navbar */}
      <header className="profile-header">
        <div className="nav-container">
          <div className="logo" onClick={handleHomeClick}>
            <span className="logo-icon">❤️</span>
            <span className="logo-text">HEARTCARE</span>
          </div>
          <nav className="navigation">
            <a href="#home" className="nav-link" onClick={handleHomeClick}>HOME</a>
            <a href="#about" className="nav-link">ABOUT</a>
            <a href="#contact" className="nav-link">CONTACT US</a>
            <button className="dashboard-btn-nav" onClick={handleBackToDashboard}>DASHBOARD</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="profile-main">
        <div className="profile-content">
          <div className="profile-card">
            
            <div className="profile-section">
              {/* Profile Photo Section */}
              <div className="profile-photo-display">
                <img
                  src={userProfile.profilePhoto || "https://via.placeholder.com/120"}
                  alt="Profile"
                  className="profile-display-photo"
                />
              </div>
              
              <h2 className="section-title">My Profile</h2>
              
              <div className="profile-form">
                <div className="form-group-horizontal">
                  <label className="form-label-left">Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="fullName"
                      value={profileData.fullName}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">{profileData.fullName}</div>
                  )}
                </div>

                <div className="form-group-horizontal">
                  <label className="form-label-left">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">{profileData.email}</div>
                  )}
                </div>

                <div className="form-group-horizontal">
                  <label className="form-label-left">Contact</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="contact"
                      value={profileData.contact}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  ) : (
                    <div className="form-display">{profileData.contact}</div>
                  )}
                </div>

                <div className="form-group-horizontal">
                  <label className="form-label-left">Address</label>
                  {isEditing ? (
                    <textarea
                      name="address"
                      value={profileData.address}
                      onChange={handleInputChange}
                      className="form-input address-textarea"
                      rows="3"
                    />
                  ) : (
                    <div className="form-display">{profileData.address}</div>
                  )}
                </div>
              </div>

              <div className="profile-actions">
                <button className="update-btn" onClick={handleUpdateProfile}>
                  {isEditing ? 'Save Profile' : 'Update Profile'}
                </button>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="profile-footer">
        <div className="footer-content">
          <p>&copy; 2025 HeartCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Profile;