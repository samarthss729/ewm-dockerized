import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const UserLogin = () => {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (loginData.email === 'admin@ewaste.com' && loginData.password === 'admin123') {
        const response = await fetch('http://localhost:9000/admin/admin-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData),
        });
        if (response.ok) {
          setMessage(<span className="success-message">Admin login successful! Redirecting...</span>);
          setTimeout(() => navigate('/admin'), 2000);
        } else {
          setMessage('Invalid Admin Credentials');
        }
      } else {
        const response = await fetch('http://localhost:9000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData),
        });
        const data = await response.json();
        if (response.ok) {
          setMessage(<span className="success-message">Login successful! Redirecting...</span>);
          setTimeout(() => navigate('/info'), 2000);
        } else {
          setMessage(data.message);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error logging in');
    }
  };

  return (
    <div className="fade-in">
      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <nav>
          <ul className="navbar">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </nav>
      </header>

      <div className="content-container">
        <div className="form-container">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Welcome Back</h2>
              <p className="card-subtitle">Sign in to your E-Waste Management account</p>
            </div>
            
            {message && (
              <div className={`message ${typeof message === 'string' ? 'error-message' : 'success-message'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  <span className="label-icon">📧</span> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your registered email"
                  value={loginData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  <span className="label-icon">🔒</span> Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">🚀</span> Sign In
                </button>
                <Link to="/register" className="btn btn-secondary">
                  <span className="btn-icon">📝</span> Create New Account
                </Link>
              </div>
            </form>
          </div>

          {/* Features Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">What You Can Do After Login</h3>
            </div>
            <div className="grid grid-3">
              <div className="feature-item">
                <div className="feature-icon">📱</div>
                <h4>Schedule Pickup</h4>
                <p>Arrange e-waste collection from your location</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📊</div>
                <h4>Track Progress</h4>
                <p>Monitor your recycling journey in real-time</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📋</div>
                <h4>View History</h4>
                <p>Access your past recycling activities</p>
              </div>
            </div>
          </div>

          {/* Admin Login Info */}
          {/* <div className="card mt-4"> */}
            {/* <div className="admin-info"> */}
              {/* <h3>👨‍💼 Admin Access</h3> */}
              {/* <p>For administrative access, use the following credentials:</p> */}
              {/* <div className="admin-credentials"> */}
                {/* <div className="credential-item"> */}
                  {/* <strong>Email:</strong> admin@ewaste.com */}
                {/* </div> */}
                {/* <div className="credential-item"> */}
                  {/* <strong>Password:</strong> admin123 */}
                {/* </div> */}
              {/* </div> */}
            {/* </div> */}
          {/* </div> */}
        </div>
      </div>

      <style jsx>{`
        .login-form {
          margin-top: 1rem;
        }

        .label-icon {
          margin-right: 0.5rem;
          font-size: 1.2rem;
        }

        .form-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-icon {
          margin-right: 0.5rem;
        }

        .feature-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .feature-item h4 {
          color: #344e41;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .feature-item p {
          color: #3a5a40;
          font-size: 0.9rem;
        }

        .admin-info {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 193, 7, 0.05) 100%);
          border-radius: 15px;
          border: 1px solid rgba(255, 193, 7, 0.2);
        }

        .admin-info h3 {
          color: #344e41;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .admin-info p {
          color: #3a5a40;
          margin-bottom: 1rem;
        }

        .admin-credentials {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .credential-item {
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 8px;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
        }

        .credential-item strong {
          color: #344e41;
        }

        @media (max-width: 768px) {
          .form-actions {
            flex-direction: column;
          }
          
          .btn {
            width: 100%;
          }
          
          .admin-credentials {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default UserLogin;
