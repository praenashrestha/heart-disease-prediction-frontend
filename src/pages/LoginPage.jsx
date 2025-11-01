import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api'; // Import the API service
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '', // Changed from username to email to match API
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (loginError) {
      setLoginError('');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email.trim() || !formData.password) {
      setLoginError('Please enter both email and password');
      return;
    }

    setIsSubmitting(true);
    setLoginError('');

    try {
      console.log('Attempting login with:', { email: formData.email });
      
      // Call the API service for login
      const result = await apiService.login(formData.email.trim(), formData.password);
      
      console.log('Login successful:', result);
      
      // Store user info in localStorage (optional, since cookies handle auth)
      if (result.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }
      
      // Call the onLogin callback if provided
      if (onLogin) {
        onLogin(result.user || result);
      }
      
      // Navigate based on user type or to dashboard
      if (result.user && result.user.userType === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
      
    } catch (error) {
      console.error('Login failed:', error);
      setLoginError(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  const handleAdminLogin = () => {
    console.log('Admin login clicked');
    // You can either:
    // 1. Navigate to a separate admin login page
    // navigate('/admin-login');
    
    // 2. Or set a flag to show different UI/behavior
    alert('Please use your admin credentials to login. Admin users will be redirected to the admin dashboard automatically.');
  };

  return (
    <div className="login-container">
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">Welcome Back!</h1>
          <p className="welcome-text">
            Don't have an account? Register with us to get started
          </p>
          <button className="signup-btn" onClick={handleSignup}>
            Sign Up
          </button>
        </div>
      </div>
      
      <div className="login-section">
        <div className="login-form-container">
          <h2 className="login-title">Login</h2>
          
          {/* Login Error Display */}
          {loginError && (
            <div className="login-error-message">
              {loginError}
            </div>
          )}
          
          <form className="login-form" onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className="input-field"
              disabled={isSubmitting}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              className="input-field"
              disabled={isSubmitting}
              required
            />
            <button 
              type="submit" 
              className="login-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          <button 
            className="admin-login-link" 
            onClick={handleAdminLogin}
            disabled={isSubmitting}
          >
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
