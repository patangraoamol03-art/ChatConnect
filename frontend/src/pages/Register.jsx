
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    console.log('Registration details:', formData);
  };

  return (
    <div className="auth-page">

      <div className="auth-visual">
        <div className="visual-content">
          <div className="brand">
            <span className="brand-icon">C</span>
            <span>ChatConnect</span>
          </div>

          <div className="visual-text">
            <p className="visual-tagline">A better way to stay connected</p>
            <h1>Every great conversation starts somewhere.</h1>
            <p>
              Create your account and make room for conversations
              that matter.
            </p>
          </div>

          <div className="chat-preview">
            <div className="preview-header">
              <div className="preview-avatar">A</div>
              <div>
                <h4>Alex Morgan</h4>
                <span>Online now</span>
              </div>
              <div className="online-dot"></div>
            </div>

            <div className="preview-messages">
              <div className="message received">
                Hey! Welcome to ChatConnect.
              </div>
              <div className="message sent">
                Thanks! Excited to get started.
              </div>
              <div className="message received">
                Let's make communication easier.
              </div>
            </div>
          </div>

          <div className="visual-footer">
            Simple conversations. Meaningful connections.
          </div>
        </div>
      </div>

      <div className="auth-form-section">
        <div className="auth-form-container">

          <div className="mobile-brand">
            <span className="brand-icon">C</span>
            <span>ChatConnect</span>
          </div>

          <div className="form-heading">
            <span className="form-label">GET STARTED</span>
            <h2>Create your account</h2>
            <p>Join ChatConnect and start connecting with people.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Enter your password again"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            <button type="submit" className="auth-button">
              Create account
              <span>→</span>
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Register;
