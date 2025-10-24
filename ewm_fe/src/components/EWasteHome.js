import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const EWasteHome = () => {
  const images = [
    '/img1.png',
    '/img2.png',
    '/img3.png',
    '/img4.png',
    '/img5.png'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: '♻️',
      title: 'Eco-Friendly Recycling',
      description: 'Responsible disposal of electronic waste with minimal environmental impact'
    },
    {
      icon: '🌱',
      title: 'Sustainable Future',
      description: 'Contributing to a greener planet through proper e-waste management'
    },
    {
      icon: '🏆',
      title: 'Certified Process',
      description: 'ISO certified recycling processes ensuring safety and compliance'
    },
    {
      icon: '💰',
      title: 'Value Recovery',
      description: 'Extracting valuable materials from discarded electronics'
    }
  ];

  const services = [
    {
      title: 'Device Pickup',
      description: 'Convenient pickup service from your location',
      link: '/pickup-details',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Booking & Tracking',
      description: 'Easy booking and real-time tracking of your e-waste',
      link: '/booking-tracking',
      color: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)'
    },
    {
      title: 'Business Solutions',
      description: 'Comprehensive e-waste management for businesses',
      link: '/business',
      color: 'linear-gradient(135deg, #00b894 0%, #00a085 100%)'
    },
    {
      title: 'Device Processing',
      description: 'Advanced processing and data destruction services',
      link: '/device-processing',
      color: 'linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)'
    }
  ];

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
            {/* <li><Link to="/news">News</Link></li> */}
            {/* <li><Link to="/faq">FAQ</Link></li> */}
          </ul>
        </nav>
      </header>

      <div className="content-container">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">Transform E-Waste into a Sustainable Future</h1>
          <p className="hero-subtitle">
            Join us in creating a cleaner environment through responsible electronic waste management
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            {/* <Link to="/info" className="btn btn-secondary">Learn More</Link> */}
          </div>
        </div>

        {/* Marquee Message */}
        <div className="marquee-message">
          🌍 Recycling e-waste is our responsibility for a Sustainable Future 🌍
        </div>

        {/* Hero Image */}
        <div className="hero-image-container">
          <img 
            src={images[currentImageIndex]} 
            alt={`E-Waste Management ${currentImageIndex + 1}`} 
            className="hero-image"
          />
        </div>

        {/* Features Section */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Why Choose Our E-Waste Management?</h2>
            <p className="card-subtitle">Leading the way in sustainable electronic waste disposal</p>
          </div>
          <div className="grid grid-4">
            {features.map((feature, index) => (
              <div key={index} className="feature-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Our Services</h2>
            <p className="card-subtitle">Comprehensive e-waste management solutions</p>
          </div>
          <div className="grid grid-2">
            {services.map((service, index) => (
              <div key={index} className="service-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="service-header" style={{background: service.color}}>
                  <h3>{service.title}</h3>
                </div>
                <div className="service-content">
                  <p>{service.description}</p>
                  {/* <Link to={service.link} className="btn btn-primary">Learn More</Link> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="card">
          <div className="cta-section text-center">
            <h2>Ready to Make a Difference?</h2>
            <p>Start your e-waste recycling journey today and contribute to a sustainable future.</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-success">Register Now</Link>
              <Link to="/login" className="btn btn-secondary">Login</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 2rem;
        }

        .hero-image-container {
          text-align: center;
          margin: 2rem 0;
        }

        .feature-card {
          text-align: center;
          padding: 2rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          color: #344e41;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .feature-card p {
          color: #3a5a40;
          line-height: 1.6;
        }

        .service-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .service-header {
          padding: 2rem;
          color: white;
          text-align: center;
        }

        .service-header h3 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .service-content {
          padding: 2rem;
          text-align: center;
        }

        .service-content p {
          margin-bottom: 1.5rem;
          color: #3a5a40;
          line-height: 1.6;
        }

        .cta-section {
          padding: 3rem 2rem;
        }

        .cta-section h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(45deg, #344e41, #3a5a40);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cta-section p {
          font-size: 1.2rem;
          color: #3a5a40;
          margin-bottom: 2rem;
        }

        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .hero-buttons,
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .cta-section h2 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default EWasteHome;
