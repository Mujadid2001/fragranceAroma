import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "./AuthContext/AuthContext.js";
import "./Account.css";

export default function LoginScreen() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const { login, loading, error } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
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
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      
      // Only navigate if login was successful
      if (result && result.success) {
        navigate('/');
      }
      // If login failed, the error will be displayed by the error state from AuthContext
    } catch (err) {
      console.error('Login error:', err);
      // Error is already handled in AuthProvider
    }
  };

  return (
    <main>
      <section aria-labelledby="login-heading">
        <h1
          id="login-heading"
          className="big-text"
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          Login to FragranceAroma
        </h1>
        
        <form className="auth-form" onSubmit={handleSubmit} aria-label="Login form">
          {error && (
            <div style={{ 
              backgroundColor: '#ffebee', 
              color: '#c62828', 
              padding: '1rem', 
              borderRadius: '5px', 
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              {error.message || 'Login failed. Please check your credentials.'}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
              style={{
                borderColor: errors.email ? '#c62828' : '#ccc'
              }}
            />
            {errors.email && (
              <span style={{ color: '#c62828', fontSize: '0.875rem' }}>
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={formData.password}
              onChange={handleChange}
              required 
              style={{
                borderColor: errors.password ? '#c62828' : '#ccc'
              }}
            />
            {errors.password && (
              <span style={{ color: '#c62828', fontSize: '0.875rem' }}>
                {errors.password}
              </span>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>
        
        <div className="auth-links">
          <p>
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
          <p>
            <Link to="/forgot-password">Forgot your password?</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
