import React from 'react';
import { Link } from 'react-router-dom';

const EWasteInfo = () => {
  const infoSections = [
    {
      title: "What is E-Waste?",
      icon: "💻",
      content: "E-waste includes electronic devices such as mobile phones, laptops, televisions, printers, refrigerators, and other appliances. Unlike regular waste, it contains valuable metals (gold, silver, copper) and hazardous materials (lead, mercury, cadmium), requiring proper disposal methods.",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "Environmental and Health Impact",
      icon: "🌍",
      content: "Improper disposal of e-waste pollutes soil and water, while burning releases toxic fumes, leading to respiratory diseases, skin disorders, and neurological damage. In developing countries, informal e-waste processing exposes workers to mercury, lead, and other dangerous substances.",
      color: "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)"
    },
    {
      title: "How to Recycle E-Waste?",
      icon: "♻️",
      content: "Responsible e-waste recycling reduces environmental impact and recovers valuable materials. Here are the best practices:",
      color: "linear-gradient(135deg, #00b894 0%, #00a085 100%)",
      list: [
        "Donate or Resell: If functional, donate or sell old electronics.",
        "Use Certified Recyclers: Ensure devices are processed safely.",
        "Manufacturer Take-Back Programs: Many brands collect old devices for recycling.",
        "Avoid Dumping: Never discard electronics in regular trash bins."
      ]
    },
    {
      title: "Global E-Waste Laws",
      icon: "⚖️",
      content: "Governments enforce strict e-waste disposal regulations to protect the environment. Major regulations include:",
      color: "linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)",
      list: [
        "WEEE Directive (Europe): Mandates proper recycling by manufacturers.",
        "India's E-Waste Rules: Enforces Extended Producer Responsibility (EPR).",
        "EPA Regulations (USA): Encourages safe e-waste recycling across states."
      ]
    },
    {
      title: "How Can You Help?",
      icon: "🤝",
      content: "Individuals can contribute by:",
      color: "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)",
      list: [
        "Buying Durable Electronics: Choose long-lasting products.",
        "Repair Instead of Replace: Upgrade old devices instead of discarding them.",
        "Recycling Responsibly: Find certified e-waste recyclers near you.",
        "Supporting Eco-Friendly Brands: Buy from companies with green policies."
      ]
    }
  ];

  const quickFacts = [
    { fact: "53.6 million metric tons", label: "E-waste generated globally in 2019" },
    { fact: "17.4%", label: "Only this much e-waste was properly recycled" },
    { fact: "$57 billion", label: "Value of raw materials in e-waste annually" },
    { fact: "40+", label: "Countries with e-waste legislation" }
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
            <li><Link to="/login">Logout</Link></li>
            <li><Link to="/info">E-Waste Info</Link></li>
            <li><Link to="/ewaste-details">E-Waste Details</Link></li>
            <li><Link to="/pickup-details">Pick-Up Party</Link></li>
            <li><Link to="/booking-tracking">Booking & Tracking</Link></li>
            <li><Link to="/news">News and Updates</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/business">Business</Link></li>
            <li><Link to="/device-processing">Device Processing</Link></li>
            <li><Link to="/offers">Offers & Discounts</Link></li>
          </ul>
        </nav>
      </header>

      <div className="content-container">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">Understanding E-Waste</h1>
          <p className="hero-subtitle">
            Learn about electronic waste, its impact on our environment, and how proper recycling can make a difference
          </p>
        </div>

        {/* Quick Facts */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Quick Facts About E-Waste</h2>
            <p className="card-subtitle">Eye-opening statistics about electronic waste</p>
          </div>
          <div className="grid grid-4">
            {quickFacts.map((item, index) => (
              <div key={index} className="fact-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="fact-number">{item.fact}</div>
                <div className="fact-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-2">
          {infoSections.map((section, index) => (
            <div key={index} className="info-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="info-header" style={{background: section.color}}>
                <div className="info-icon">{section.icon}</div>
                <h3>{section.title}</h3>
              </div>
              <div className="info-content">
                <p>{section.content}</p>
                {section.list && (
                  <ul className="info-list">
                    {section.list.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="card">
          <div className="cta-section text-center">
            <h2>Ready to Take Action?</h2>
            <p>Join our e-waste recycling program and contribute to a sustainable future.</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-success">Start Recycling</Link>
              <Link to="/pickup-details" className="btn btn-secondary">Schedule Pickup</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .fact-card {
          text-align: center;
          padding: 2rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .fact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .fact-number {
          font-size: 1.8rem;
          font-weight: 700;
          color: #344e41;
          margin-bottom: 0.5rem;
        }

        .fact-label {
          color: #3a5a40;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .info-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          margin-bottom: 2rem;
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .info-header {
          padding: 2rem;
          color: white;
          text-align: center;
          position: relative;
        }

        .info-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .info-header h3 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .info-content {
          padding: 2rem;
        }

        .info-content p {
          color: #3a5a40;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .info-list {
          list-style: none;
          padding: 0;
        }

        .info-list li {
          padding: 0.75rem 0;
          border-bottom: 1px solid #e0e0e0;
          color: #3a5a40;
          position: relative;
          padding-left: 1.5rem;
        }

        .info-list li:before {
          content: "✓";
          position: absolute;
          left: 0;
          color: #588157;
          font-weight: bold;
        }

        .info-list li:last-child {
          border-bottom: none;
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
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .cta-section h2 {
            font-size: 2rem;
          }
          
          .fact-number {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default EWasteInfo;
