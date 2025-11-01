import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api'; // Import the API service
import './SignupPage.css';

const SignupPage = ({ onRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    location: '',
    longitude: '',
    latitude: '',
    password: '',
    passwordConfirm: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Clear API error when user makes changes
    if (apiError) {
      setApiError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.birthDate) {
      newErrors.birthDate = 'Date of birth is required';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    
    if (!formData.longitude.trim()) {
      newErrors.longitude = 'Longitude is required';
    } else if (isNaN(formData.longitude) || formData.longitude < -180 || formData.longitude > 180) {
      newErrors.longitude = 'Longitude must be a valid number between -180 and 180';
    }
    
    if (!formData.latitude.trim()) {
      newErrors.latitude = 'Latitude is required';
    } else if (isNaN(formData.latitude) || formData.latitude < -90 || formData.latitude > 90) {
      newErrors.latitude = 'Latitude must be a valid number between -90 and 90';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!formData.passwordConfirm) {
      newErrors.passwordConfirm = 'Please confirm your password';
    } else if (formData.password !== formData.passwordConfirm) {
      newErrors.passwordConfirm = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setApiError('');
    
    try {
      // Convert coordinates to numbers
      const registrationData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        birthDate: formData.birthDate,
        location: formData.location.trim(),
        longitude: parseFloat(formData.longitude),
        latitude: parseFloat(formData.latitude),
        password: formData.password,
        passwordConfirm: formData.passwordConfirm
      };
      
      console.log('Sending registration data:', registrationData);
      
      // Call the API service
      const result = await apiService.signup(registrationData);
      
      console.log('Registration successful:', result);
      
      // Store user info in localStorage (optional, since cookies handle auth)
      if (result.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }
      
      // Call the onRegister callback if provided
      if (onRegister) {
        onRegister(result.user || result);
      }
      
      // Show success message
      alert('Registration successful! You can now login.');
      
      // Navigate to login page
      navigate('/login');
      
    } catch (error) {
      console.error('Registration failed:', error);
      setApiError(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          }));
        },
        (error) => {
          alert('Unable to retrieve your location. Please enter manually.');
          console.error('Geolocation error:', error);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className="signup-container">
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">Hello, Friend!</h1>
          <p className="welcome-text">
            Enter your details and start your journey with us
          </p>
          <button className="signin-btn" onClick={handleSignIn}>
            Sign In
          </button>
        </div>
      </div>
      
      <div className="register-section">
        <div className="register-form-container">
          <h2 className="register-title">Register Now</h2>
          
          {/* API Error Display */}
          {apiError && (
            <div className="api-error-message">
              {apiError}
            </div>
          )}
          
          <form className="register-form" onSubmit={handleRegister}>
            
            {/* Name Fields */}
            <div className="form-row">
              <div className="input-container">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.firstName ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              <div className="input-container">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.lastName ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            {/* Email Field */}
            <div className="form-row">
              <div className="input-container full-width">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`input-field ${errors.email ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>

            {/* Date of Birth Field */}
            <div className="form-row">
              <div className="input-container full-width">
                <label className="date-label">Date of Birth</label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  className={`input-field date-field ${errors.birthDate ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.birthDate && <span className="error-message">{errors.birthDate}</span>}
              </div>
            </div>

            {/* Location Field */}
            <div className="form-row">
              <div className="input-container full-width">
                <input
                  type="text"
                  name="location"
                  placeholder="Location (City, Country)"
                  value={formData.location}
                  onChange={handleInputChange}
                  className={`input-field ${errors.location ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.location && <span className="error-message">{errors.location}</span>}
              </div>
            </div>

            {/* Coordinates Fields */}
            <div className="form-row">
              <div className="input-container">
                <input
                  type="number"
                  name="longitude"
                  placeholder="Longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.longitude ? 'error' : ''}`}
                  step="any"
                  min="-180"
                  max="180"
                  disabled={isSubmitting}
                  required
                />
                {errors.longitude && <span className="error-message">{errors.longitude}</span>}
              </div>
              <div className="input-container">
                <input
                  type="number"
                  name="latitude"
                  placeholder="Latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.latitude ? 'error' : ''}`}
                  step="any"
                  min="-90"
                  max="90"
                  disabled={isSubmitting}
                  required
                />
                {errors.latitude && <span className="error-message">{errors.latitude}</span>}
              </div>
            </div>

            {/* Get Location Button */}
            <div className="form-row">
              <button
                type="button"
                className="location-btn"
                onClick={getCurrentLocation}
                disabled={isSubmitting}
              >
                📍 Get Current Location
              </button>
            </div>

            {/* Password Fields */}
            <div className="form-row">
              <div className="input-container">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.password ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              <div className="input-container">
                <input
                  type="password"
                  name="passwordConfirm"
                  placeholder="Confirm Password"
                  value={formData.passwordConfirm}
                  onChange={handleInputChange}
                  className={`input-field half-width ${errors.passwordConfirm ? 'error' : ''}`}
                  disabled={isSubmitting}
                  required
                />
                {errors.passwordConfirm && <span className="error-message">{errors.passwordConfirm}</span>}
              </div>
            </div>

            <button type="submit" className="register-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Register'}
            </button>
          </form>
          
          <p className="terms-text">
            By clicking Register, I agree to your terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
