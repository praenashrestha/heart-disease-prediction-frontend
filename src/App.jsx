import React, { useState } from 'react'
import HeartGuard from './components/HeartGuard/HeartGuard'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import PatientDashboard from './pages/PatientDashboard'
import Profile from './pages/profile'
import Prediction from './pages/prediction'
import { Route, Routes, useNavigate } from "react-router-dom";

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    address: '',
    birthDate: '',
    profilePhoto: null
  });
  const navigate = useNavigate();

  const handleLogin = (username) => {
    setCurrentUser(username);
    navigate('/dashboard');
  };

  const handleRegister = (registrationData) => {
    setCurrentUser(registrationData.username);
    setUserProfile({
      firstName: registrationData.firstName,
      lastName: registrationData.lastName,
      email: registrationData.email,
      contact: registrationData.contact,
      address: registrationData.address,
      birthDate: registrationData.birthDate,
      profilePhoto: registrationData.profileImage ? URL.createObjectURL(registrationData.profileImage) : null
    });
    navigate('/dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserProfile({
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      address: '',
      birthDate: '',
      profilePhoto: null
    });
    navigate('/');
  };

  const handlePredictionStart = () => {
    navigate('/prediction');
  };

  const handleProfilePhotoUpdate = (photoUrl) => {
    setUserProfile(prev => ({
      ...prev,
      profilePhoto: photoUrl
    }));
  };

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedProfile
    }));
  };

  return (
    <Routes>
      <Route path="/" element={<HeartGuard />} />
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      <Route path="/signup" element={<SignupPage onRegister={handleRegister} />} />
      <Route path="/dashboard" element={
        <PatientDashboard
          patientName={currentUser}
          userProfile={userProfile}
          onLogout={handleLogout}
          onStartPrediction={handlePredictionStart}
          onProfilePhotoUpdate={handleProfilePhotoUpdate}
        />
      } />
      <Route path="/profile" element={
        <Profile
          patientName={currentUser}
          userProfile={userProfile}
          onLogout={handleLogout}
          onProfileUpdate={handleProfileUpdate}
        />
      } />
      <Route path="/prediction" element={
        <Prediction
          patientName={currentUser}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      } />
    </Routes>
  )
}

export default App