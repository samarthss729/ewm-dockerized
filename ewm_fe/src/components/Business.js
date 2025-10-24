import React, { useState } from 'react';

const Business = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', email: '', location: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:9000/business/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage('Error submitting application.');
      console.error(err);
    }
  };

  return (
    <div className="business-container font-20">
      <style>{`.font-20 { font-size: 20px; font-family: Arial; }`}</style>

      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <br />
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
            <li><a href="/faq">FAQs</a></li>
            <li><a href="/business">Business</a></li>
            <li><a href="/device-processing">Device Processing</a></li>
            <li><a href="/offers">Offers & Discounts</a></li>
          </ul>
        </nav>
      </header>

      <h2>Partner With Us - Register Your E-Waste Pickup Business</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr><td>Pickup Party Name:</td><td><input name="name" onChange={handleChange} required /></td></tr>
            <tr><td>Contact Number:</td><td><input name="contact" onChange={handleChange} required /></td></tr>
            <tr><td>Email ID:</td><td><input name="email" onChange={handleChange} required /></td></tr>
            <tr><td>Location/Address:</td><td><input name="location" onChange={handleChange} required /></td></tr>
            <tr><td><button type="submit">Submit Application</button></td></tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default Business;
