import React, { useState } from "react";

const EWasteDetails = () => {
  const [details, setDetails] = useState({
    email: "",
    type: "",
    quantity: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:9000/ewaste", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(details),
      });

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error("Error submitting e-waste details:", error);
      alert("Failed to submit e-waste details.");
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
        <div className="form-container">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Input Your E-Waste Details</h2>
              <p className="card-subtitle">Provide information about your electronic waste</p>
            </div>
            
            <form onSubmit={handleSubmit} className="ewaste-form">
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
                  value={details.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="type">
                  <span className="label-icon">📱</span> E-Waste Description
                </label>
                <textarea
                  id="type"
                  name="type"
                  className="form-input form-textarea"
                  placeholder="Describe your e-waste (e.g., old laptop, broken phone, etc.)"
                  value={details.type}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="quantity">
                  <span className="label-icon">⚖️</span> Quantity (kg)
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  className="form-input"
                  placeholder="Enter weight in kilograms"
                  value={details.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">📤</span> Submit Details
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ewaste-form {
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

export default EWasteDetails;
