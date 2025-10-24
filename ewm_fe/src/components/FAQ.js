import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "What is Electrical and Electronic Equipment (EEE)?",
      answer: "Under the E-Waste (Management) Rules, 2022, 'Electrical and Electronic Equipment' (EEE) means equipment which are dependent on electric current or electro-magnetic field in order to become functional and also the equipment for the generation, transfer and measurements of the electricity."
    },
    {
      id: 2,
      question: "What is E-Waste?",
      answer: "E-Waste means electrical and electronic equipment, including solar photovoltaic modules or panels or cells, whole or in part discarded as waste, as well as rejects from manufacturing, refurbishment and repair processes."
    },
    {
      id: 3,
      question: "What is general composition of E-Waste?",
      answer: "E-waste contains useful material of economic benefit such as plastics, iron, glass, aluminum, copper, precious metals such as silver, gold, platinum, palladium and indium etc and rare earth elements such as lanthanum, neodymium etc. and hazardous substances such as lead, cadmium, mercury etc. and other toxic substances such as polychlorinated bi-phenyls, etched chemicals, etc. The most complex mix of substances is usually present in the printed circuit boards (PCBs)/ printed wiring boards (PWBs)."
    },
    {
      id: 4,
      question: "Whether E-Waste contains hazardous substances?",
      answer: "Yes, E-Waste contains hazardous substances such as Lead, Cadmium, Mercury, Hexavalent Chromium, Polychlorinated Bi-phenyls (PCBs), Brominated Flame Retardants (BFR), etc."
    },
    {
      id: 5,
      question: "Can E-Waste pose problems to health and environment?",
      answer: "E-Waste can cause health risks and damage to environment if the E-Waste is opened-up and attempts are made for retrieval of useful components or material in an un-scientific manner or if the material is disposed in open. The electronic and electrical equipment (EEE) after their useful life may not cause any harm if stored safely in households/stores. The electrical and electronic equipment (EEE) have valuable materials and hazardous/toxics substances in their components. E-Waste can be considered as a resource that contains useful material of economic benefit for recovery of plastics, iron, glass, aluminum, copper and precious metals such as silver, gold, platinum, and palladium and lead, cadmium, mercury etc. However, at the same time presence of heavy metals (As, Cd, Hg, Pb etc.) and other toxic substances such as Polychlorinated Bi-phenyls (PCBs), etched chemicals, etc. may pose risk to health and environment during handling and recovery operations."
    },
    {
      id: 6,
      question: "What regulation are applicable for the management of E-Waste in India?",
      answer: "The management of E-Waste in India is presently regulated under E-Waste (Management) Rules, 2022 under the Environment Protection Act, 1986. Further the Rules are effective from 01-04-2023. Rules are available at CPCB's website (Link http://cpcb.nic.in/e-waste/)."
    },
    {
      id: 7,
      question: "What is the overall objective of the E-Waste (Management) Rules, 2022?",
      answer: "The overall objective of E-Waste (Management) Rules, 2022 is to take all steps required to ensure that E-Waste is managed in a manner which shall protect health and environment against any adverse effects, which may result from such E-Waste."
    },
    {
      id: 8,
      question: "What are the salient features of the E-Waste (Management) Rules, 2022?",
      answer: "The salient features include: Extended Producer Responsibility (EPR) for producers, 106 EEEs under seven categories covered, focus on recycling targets, provision for EPR certificate generation, encouraging re-use of EEEs, management of Solar photo-voltaic modules, provision for environmental compensation charges, quarterly and annual returns by producers, and audit of stakeholders."
    },
    {
      id: 9,
      question: "The E-Waste (Management) Rules, 2022 shall apply to whom?",
      answer: "The E-Waste (Management) Rules, 2022 shall apply to every Manufacturer, Producer, Recycler, Refurbisher and Dismantler involved in manufacture, sale, transfer, purchase, refurbishing, dismantling, recycling and processing of e-waste or electrical and electronic equipment listed in Schedule I, including their components, consumables, parts and spares which make the product operational."
    },
    {
      id: 10,
      question: "Entities required to register at E-Waste EPR Portal?",
      answer: "As per the E-waste (Management) Rules, 2022, following entities are required to register at E-Waste -EPR Portal: Manufacturer, Producer, Refurbisher, and Recycler."
    }
  ];

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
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
            <li><Link to="/info">E-Waste Info</Link></li>
            <li><Link to="/ewaste-details">E-Waste Details</Link></li>
            <li><Link to="/pickup-details">Pick-Up Party</Link></li>
            <li><Link to="/booking-tracking">Booking & Tracking</Link></li>
            <li><Link to="/news">News</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/business">Business</Link></li>
            <li><Link to="/device-processing">Device Processing</Link></li>
          </ul>
        </nav>
      </header>

      <div className="content-container">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">Frequently Asked Questions</h1>
          <p className="hero-subtitle">
            Find answers to common questions about e-waste management and recycling
          </p>
        </div>

        {/* FAQ Section */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Common Questions About E-Waste</h2>
            <p className="card-subtitle">Everything you need to know about electronic waste management</p>
          </div>
          
          <div className="faq-container">
            {faqData.map((faq) => (
              <div key={faq.id} className="faq-item slide-in" style={{animationDelay: `${faq.id * 0.1}s`}}>
                <div 
                  className={`faq-question ${openFaq === faq.id ? 'active' : ''}`}
                  onClick={() => toggleFaq(faq.id)}
                >
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{openFaq === faq.id ? '−' : '+'}</span>
                </div>
                <div className={`faq-answer ${openFaq === faq.id ? 'open' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="card">
          <div className="contact-section text-center">
            <h2>Still Have Questions?</h2>
            <p>Can't find what you're looking for? Contact our support team for assistance.</p>
            <div className="contact-buttons">
              <Link to="/register" className="btn btn-primary">Get Started</Link>
              <Link to="/info" className="btn btn-secondary">Learn More</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .faq-container {
          margin-top: 2rem;
        }

        .faq-item {
          border: 1px solid #e1e8ed;
          border-radius: 10px;
          margin-bottom: 1rem;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-item:hover {
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .faq-question {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
        }

        .faq-question:hover {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
        }

        .faq-question.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .faq-question h3 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          flex: 1;
        }

        .faq-icon {
          font-size: 1.5rem;
          font-weight: bold;
          margin-left: 1rem;
          transition: transform 0.3s ease;
        }

        .faq-question.active .faq-icon {
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
          background: white;
        }

        .faq-answer.open {
          max-height: 500px;
        }

        .faq-answer p {
          padding: 1.5rem;
          margin: 0;
          color: #666;
          line-height: 1.6;
        }

        .contact-section {
          padding: 3rem 2rem;
        }

        .contact-section h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(45deg, #2c3e50, #34495e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-section p {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 2rem;
        }

        .contact-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .contact-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .contact-section h2 {
            font-size: 2rem;
          }
          
          .faq-question h3 {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default FAQ;
