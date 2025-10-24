import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const UserRegistration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    mobno: '',
    addr: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:9000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(<span className="success-message">Registration successful! Redirecting to login...</span>);
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error registering user');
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
            {/* <li><Link to="/info">E-Waste Info</Link></li> */}
          </ul>
        </nav>
      </header>

      <div className="content-container">
        <div className="form-container">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Create Your Account</h2>
              <p className="card-subtitle">Join us in making the world a cleaner place</p>
            </div>
            
            {message && (
              <div className={`message ${typeof message === 'string' ? 'error-message' : 'success-message'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="registration-form">
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  <span className="label-icon">👤</span> Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  <span className="label-icon">📧</span> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={formData.email}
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
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="mobno">
                  <span className="label-icon">📱</span> Mobile Number
                </label>
                <input
                  type="tel"
                  id="mobno"
                  name="mobno"
                  className="form-input"
                  placeholder="Enter your mobile number"
                  value={formData.mobno}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="addr">
                  <span className="label-icon">🏠</span> Address
                </label>
                <textarea
                  id="addr"
                  name="addr"
                  className="form-input form-textarea"
                  placeholder="Enter your complete address"
                  value={formData.addr}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">✅</span> Create Account
                </button>
                <Link to="/login" className="btn btn-secondary">
                  <span className="btn-icon">🔐</span> Already have an account? Login
                </Link>
              </div>
            </form>
          </div>

          {/* Benefits Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">Why Register with Us?</h3>
            </div>
            <div className="grid grid-3">
              <div className="benefit-item">
                <div className="benefit-icon">🌱</div>
                <h4>Eco-Friendly</h4>
                <p>Contribute to environmental conservation</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">💰</div>
                <h4>Value Recovery</h4>
                <p>Get value from your old electronics</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">🏆</div>
                <h4>Certified Process</h4>
                <p>Safe and compliant recycling</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .registration-form {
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

        .benefit-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .benefit-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .benefit-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .benefit-item h4 {
          color: #344e41;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .benefit-item p {
          color: #3a5a40;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .form-actions {
            flex-direction: column;
          }
          
          .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default UserRegistration;
