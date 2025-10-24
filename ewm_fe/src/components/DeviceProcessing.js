import React, { useState } from 'react';

const DeviceProcessing = () => {
  const [description, setDescription] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:9000/process-device', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      });

      const data = await res.json();
      setRecommendation(data.recommendation);
    } catch (error) {
      console.error('Error:', error);
      setRecommendation('Error processing your request.');
    }
  };

  return (
    <div className="device-processing font-20">
      <style>{`
        .font-20 { font-size: 20px; font-family: Arial; }
        textarea { width: 100%; height: 100px; padding: 10px; }
        button { font-size: 20px; margin-top: 10px; }
      `}</style>

      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <br />
        <nav>
          <ul className="navbar">
            <li><a href="/">Home</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/info">E-Waste Info</a></li>
            <li><a href="/ewaste-details">E-Waste Details</a></li>
            <li><a href="/pickup-details">Pick-Up Party</a></li>
            <li><a href="/booking-tracking">Booking & Tracking</a></li>
            <li><a href="/news">News and Updates</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/business">Business</a></li>
            <li><a href="/device-processing">Device Processing</a></li>
            <li><a href="/offers">Offers & Discounts</a></li>
          </ul>
        </nav>
      </header>

      <h2>AI-based E-Waste Processing Advisor</h2>
      <p>Enter a description of your electronic waste device below:</p>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="e.g. old broken smartphone with battery issues"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <button type="submit">Get Recommendation</button>
      </form>

      {recommendation && (
        <div>
          <h3>Recommendation:</h3>
          <p>{recommendation}</p>
        </div>
      )}
    </div>
  );
};

export default DeviceProcessing;
