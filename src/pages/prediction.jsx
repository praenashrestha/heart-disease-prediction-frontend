import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./prediction.css";

function Prediction({ patientName, userProfile, onLogout }) {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    // Basic Information
    age: '',
    sex: '',
    
    // Clinical Parameters
    cp: '',              // chest pain type
    trestbps: '',        // resting blood pressure
    chol: '',            // serum cholesterol
    fbs: '',             // fasting blood sugar
    restecg: '',         // resting ECG
    thalach: '',         // maximum heart rate achieved
    exang: '',           // exercise induced angina
    oldpeak: '',         // ST depression induced by exercise
    slope: '',           // slope of the peak exercise ST segment
    ca: '',              // number of major vessels
    thal: ''             // thalassemia
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [doctors, setDoctors] = useState(null);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState(false);
  const [doctorError, setDoctorError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Convert form data to API format
      const apiData = {
        age: parseInt(formData.age),
        sex: parseInt(formData.sex),
        cp: parseInt(formData.cp),
        trestbps: parseInt(formData.trestbps),
        chol: parseInt(formData.chol),
        fbs: parseInt(formData.fbs),
        restecg: parseInt(formData.restecg),
        thalach: parseInt(formData.thalach),
        exang: parseInt(formData.exang),
        oldpeak: parseFloat(formData.oldpeak),
        slope: parseInt(formData.slope),
        ca: parseInt(formData.ca),
        thal: parseInt(formData.thal)
      };

      const response = await fetch('http://localhost:5000/api/v1/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setResult(result);
      console.log('Prediction result:', result);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setError(error.message || 'Failed to get prediction. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDoctorRecommendation = async () => {
    if (!result) return;
    
    setIsLoadingDoctors(true);
    setDoctorError(null);
    
    try {
      const recommendationData = {
        risk_level: result.risk_level,
        risk_percentage: result.risk_percentage,
        patient_location: [27.7172, 85.3240], // Kathmandu coordinates
        limit: 3
      };

      const response = await fetch('http://localhost:5000/api/v1/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(recommendationData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const doctorResult = await response.json();
      setDoctors(doctorResult);
      console.log('Doctor recommendations:', doctorResult);
      
    } catch (error) {
      console.error('Error fetching doctor recommendations:', error);
      setDoctorError(error.message || 'Failed to get doctor recommendations. Please try again.');
    } finally {
      setIsLoadingDoctors(false);
    }
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  const resetForm = () => {
    setResult(null);
    setError(null);
    setDoctors(null);
    setDoctorError(null);
    setFormData({
      age: '',
      sex: '',
      cp: '',
      trestbps: '',
      chol: '',
      fbs: '',
      restecg: '',
      thalach: '',
      exang: '',
      oldpeak: '',
      slope: '',
      ca: '',
      thal: ''
    });
  };

  const formatSpecialization = (spec) => {
    return spec.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="star empty">☆</span>);
    }
    return stars;
  };

  return (
    <div className="prediction-container">
      {/* Header/Navbar */}
      <header className="prediction-header">
        <div className="nav-container">
          <div className="logo" onClick={handleHomeClick}>
            <span className="logo-icon">❤️</span>
            <span className="logo-text">HEARTCARE</span>
          </div>
          <nav className="navigation">
            <a href="#home" className="nav-link" onClick={handleHomeClick}>HOME</a>
            <a href="#about" className="nav-link">ABOUT</a>
            <a href="#contact" className="nav-link">CONTACT US</a>
            <button className="profile-btn-nav" onClick={handleProfileClick}>PROFILE</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="prediction-main">
        <div className="prediction-content">
          <div className="form-header">
            <h1 className="form-title">Heart Disease Risk Prediction</h1>
            <p className="form-subtitle">Please provide the following clinical parameters for accurate heart disease risk assessment</p>
          </div>

          {/* Results Display */}
          {result && (
            <div className="result-container">
              <div className={`result-card ${result.risk_level.toLowerCase()}-risk`}>
                <h2 className="result-title">Prediction Results</h2>
                <div className="result-summary">
                  <div className="risk-percentage">
                    <span className="percentage">{result.risk_percentage}%</span>
                    <span className="risk-level">{result.risk_level} Risk</span>
                  </div>
                  <div className="recommendation">
                    <p>{result.interpretation.recommendation}</p>
                  </div>
                </div>
                <div className="result-details">
                  <div className="detail-item">
                    <span className="label">Prediction:</span>
                    <span className="value">{result.prediction === 1 ? 'Disease Likely' : 'Disease Unlikely'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Confidence:</span>
                    <span className="value">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Model:</span>
                    <span className="value">{result.model_info.model_type}</span>
                  </div>
                </div>
                <div className="result-actions">
                  <button 
                    className="btn-doctor-recommendation" 
                    onClick={handleDoctorRecommendation}
                    disabled={isLoadingDoctors}
                  >
                    {isLoadingDoctors ? 'Finding Doctors...' : 'Find Recommended Doctors'}
                  </button>
                  <button className="btn-secondary" onClick={resetForm}>
                    Make Another Prediction
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Doctor Recommendations */}
          {doctors && (
            <div className="doctors-container">
              <div className="doctors-header">
                <h2 className="doctors-title">Recommended Cardiologists</h2>
                <p className="doctors-subtitle">
                  Based on your {result.risk_level.toLowerCase()} risk level ({result.risk_percentage}%), 
                  here are the top cardiologists in Kathmandu:
                </p>
              </div>
              
              <div className="doctors-grid">
                {doctors.recommendations.map((doctor, index) => (
                  <div key={doctor.doctor_id} className="doctor-card">
                    <div className="doctor-header">
                      <div className="doctor-rank">#{index + 1}</div>
                      <div className="doctor-main-info">
                        <h3 className="doctor-name">{doctor.name}</h3>
                        <p className="doctor-specialization">{formatSpecialization(doctor.specialization)}</p>
                        <p className="doctor-hospital">{doctor.hospital}</p>
                      </div>
                    </div>
                    
                    <div className="doctor-details">
                      <div className="doctor-rating">
                        <div className="stars">
                          {renderStars(doctor.rating)}
                        </div>
                        <span className="rating-value">{doctor.rating}/5</span>
                        <span className="total-reviews">({doctor.total_reviews} reviews)</span>
                      </div>
                      
                      <div className="doctor-info-grid">
                        <div className="info-item">
                          <span className="info-label">Experience:</span>
                          <span className="info-value">{doctor.years_experience} years</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Distance:</span>
                          <span className="info-value">{doctor.distance_km} km away</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Consultation Fee:</span>
                          <span className="info-value">Rs. {doctor.consultation_fee}</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Match Score:</span>
                          <span className="info-value">{(doctor.total_score * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                      
                      <div className="doctor-contact">
                        <div className="contact-item">
                          <span className="contact-icon">📍</span>
                          <span>{doctor.address}</span>
                        </div>
                        <div className="contact-item">
                          <span className="contact-icon">📞</span>
                          <span>{doctor.phone}</span>
                        </div>
                        <div className="contact-item">
                          <span className="contact-icon">✉️</span>
                          <span>{doctor.email}</span>
                        </div>
                      </div>
                      
                      {doctor.detailed_ratings.total_reviews > 0 && (
                        <div className="detailed-ratings">
                          <h4>Patient Ratings:</h4>
                          <div className="rating-breakdown">
                            <div className="rating-item">
                              <span>Knowledge:</span>
                              <span>{doctor.detailed_ratings.knowledge}/5</span>
                            </div>
                            <div className="rating-item">
                              <span>Helpfulness:</span>
                              <span>{doctor.detailed_ratings.helpfulness}/5</span>
                            </div>
                            <div className="rating-item">
                              <span>Punctuality:</span>
                              <span>{doctor.detailed_ratings.punctuality}/5</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Doctor Error Display */}
          {doctorError && (
            <div className="error-container">
              <div className="error-message">
                <h3>Error Loading Doctor Recommendations</h3>
                <p>{doctorError}</p>
                <button className="btn-secondary" onClick={handleDoctorRecommendation}>
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="error-container">
              <div className="error-message">
                <h3>Error</h3>
                <p>{error}</p>
              </div>
            </div>
          )}

          {/* Form */}
          {!result && (
            <form onSubmit={handleSubmit} className="assessment-form">
              {/* Basic Information */}
              <section className="form-section">
                <h2 className="section-title">Basic Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      placeholder="Enter age in years"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="sex">Sex</label>
                    <select
                      id="sex"
                      name="sex"
                      value={formData.sex}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select sex</option>
                      <option value="1">Male</option>
                      <option value="0">Female</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Clinical Parameters */}
              <section className="form-section">
                <h2 className="section-title">Clinical Parameters</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cp">Chest Pain Type</label>
                    <select
                      id="cp"
                      name="cp"
                      value={formData.cp}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select chest pain type</option>
                      <option value="0">Typical Angina</option>
                      <option value="1">Atypical Angina</option>
                      <option value="2">Non-Anginal Pain</option>
                      <option value="3">Asymptomatic</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="trestbps">Resting Blood Pressure (mmHg)</label>
                    <input
                      type="number"
                      id="trestbps"
                      name="trestbps"
                      value={formData.trestbps}
                      onChange={handleInputChange}
                      placeholder="e.g., 120"
                      min="80"
                      max="250"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="chol">Serum Cholesterol (mg/dl)</label>
                    <input
                      type="number"
                      id="chol"
                      name="chol"
                      value={formData.chol}
                      onChange={handleInputChange}
                      placeholder="e.g., 200"
                      min="100"
                      max="600"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fbs">Fasting Blood Sugar 120 mg/dl</label>
                    <select
                      id="fbs"
                      name="fbs"
                      value={formData.fbs}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select option</option>
                      <option value="1">Yes</option>
                      <option value="0">No</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="restecg">Resting ECG Results</label>
                    <select
                      id="restecg"
                      name="restecg"
                      value={formData.restecg}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select ECG result</option>
                      <option value="0">Normal</option>
                      <option value="1">ST-T Wave Abnormality</option>
                      <option value="2">Left Ventricular Hypertrophy</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="thalach">Maximum Heart Rate Achieved</label>
                    <input
                      type="number"
                      id="thalach"
                      name="thalach"
                      value={formData.thalach}
                      onChange={handleInputChange}
                      placeholder="e.g., 150"
                      min="60"
                      max="220"
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Exercise and Additional Parameters */}
              <section className="form-section">
                <h2 className="section-title">Exercise and Additional Tests</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="exang">Exercise Induced Angina</label>
                    <select
                      id="exang"
                      name="exang"
                      value={formData.exang}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select option</option>
                      <option value="1">Yes</option>
                      <option value="0">No</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="oldpeak">ST Depression (Exercise vs Rest)</label>
                    <input
                      type="number"
                      id="oldpeak"
                      name="oldpeak"
                      value={formData.oldpeak}
                      onChange={handleInputChange}
                      placeholder="e.g., 1.2"
                      min="0"
                      max="10"
                      step="0.1"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="slope">Slope of Peak Exercise ST Segment</label>
                    <select
                      id="slope"
                      name="slope"
                      value={formData.slope}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select slope</option>
                      <option value="0">Upsloping</option>
                      <option value="1">Flat</option>
                      <option value="2">Downsloping</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="ca">Number of Major Vessels (0-3)</label>
                    <select
                      id="ca"
                      name="ca"
                      value={formData.ca}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select number</option>
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                    </select>
                    <small className="form-help">Colored by fluoroscopy</small>
                  </div>
                  <div className="form-group">
                    <label htmlFor="thal">Thalassemia</label>
                    <select
                      id="thal"
                      name="thal"
                      value={formData.thal}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select type</option>
                      <option value="1">Normal</option>
                      <option value="2">Fixed Defect</option>
                      <option value="3">Reversible Defect</option>
                    </select>
                  </div>
                </div>
              </section>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={handleDashboardClick}>
                  Back to Dashboard
                </button>
                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Analyzing...' : 'Get Heart Disease Prediction'}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="prediction-footer">
        <div className="footer-content">
          <p>&copy; 2025 HeartCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Prediction;
