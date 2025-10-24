import React, { useEffect, useState } from 'react';

const PickUpDetails = () => {
  const [parties, setParties] = useState([]);

  useEffect(() => {
    const fetchParties = async () => {
      const res = await fetch('http://localhost:9000/admin/pickup-parties');
      const data = await res.json();
      setParties(data);
    };
    fetchParties();
  }, []);

  return (
    <div className="fade-in">
      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <nav>
          <ul className="navbar">
            <li><a href="/">Home</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/login">Logout</a></li>
            <li><a href="/info">E-Waste Info</a></li>
            <li><a href="/ewaste-details">E-Waste Details</a></li>
            <li><a href="/pickup-details">Pick-Up Party</a></li>
            <li><a href="/booking-tracking">Booking & Tracking</a></li>
            <li><a href="/news">News and Updates</a></li>
            <li> <a href="/faq">FAQs</a></li>
            <li><a href="/business">Business</a></li>
            <li><a href="/device-processing">Device Processing</a></li>
            <li><a href="/offers">Offers & Discounts</a></li>
          </ul>
        </nav>
      </header>

      <div className="content-container">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Pick-Up Party Details</h2>
            <p className="card-subtitle">Available pickup parties in your area</p>
          </div>
          
          <div className="table-container">
            <table className="pickup-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {parties.map((party) => (
                  <tr key={party.id}>
                    <td>{party.id}</td>
                    <td>{party.name}</td>
                    <td>{party.contact}</td>
                    <td>{party.email}</td>
                    <td>{party.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        .table-container {
          overflow-x: auto;
          margin-top: 1rem;
        }
        
        .pickup-table {
          width: 100%;
          border-collapse: collapse;
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
        
        .pickup-table th, .pickup-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid #e0e0e0;
        }
        
        .pickup-table th {
          background: linear-gradient(135deg, #588157 0%, #3a5a40 100%);
          color: #dad7cd;
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .pickup-table td {
          color: #344e41;
          font-size: 0.95rem;
        }
        
        .pickup-table tr:nth-child(even) {
          background-color: #f8f9fa;
        }
        
        .pickup-table tr:hover {
          background-color: #e8f5e8;
          transition: background-color 0.3s ease;
        }
        
        .pickup-table tr:last-child td {
          border-bottom: none;
        }
        
        @media (max-width: 768px) {
          .pickup-table {
            font-size: 0.8rem;
          }
          
          .pickup-table th, .pickup-table td {
            padding: 0.75rem 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PickUpDetails;
