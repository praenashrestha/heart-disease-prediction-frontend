class ApiService {
  constructor() {
    this.baseURL ='http://localhost:5000';
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include', 
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          this.handleAuthError();
        }
        throw new Error(data.error || data.message || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  handleAuthError() {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  // Authentication methods
  async signup(userData) {
    return this.request('/api/v1/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(email, password) {
    return this.request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout() {
    return this.request('/api/v1/auth/logout', {
      method: 'POST',
    });
  }

async getProfile() {
  try {
    return this.request('/api/v1/auth/profile');
  } catch (error) {
    // Don't redirect on profile check failure
    if (error.message.includes('401')) {
      return null;
    }
    throw error;
  }
}


  // Heart disease prediction
  async predictHeartDisease(patientData) {
    return this.request('/api/v1/predict', {
      method: 'POST',
      body: JSON.stringify(patientData),
    });
  }

  // Doctor recommendations
  async getDoctorRecommendations(data) {
    return this.request('/api/v1/recommend', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

// Export singleton instance
export const apiService = new ApiService();
