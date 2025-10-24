import React, { useEffect, useState } from 'react';

const OffersAndDiscounts = () => {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    const fetchOffers = async () => {
      const res = await fetch('http://localhost:9000/admin/offers');
      const data = await res.json();
      setOffers(data);
    };
    fetchOffers();
  }, []);

  return (
    <div className="offers-container font-20">
      <style>{`
        .font-20 {
          
          font-family: Arial;
        }
        .card {
          border: 1px solid #ccc;
          padding: 15px;
          border-radius: 10px;
          width: 300px;
          margin: 15px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        .card img {
          max-width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 5px;
        }
        .cards-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
        }
      `}</style>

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

      <h2>Offers & Discounts</h2>
      <div className="cards-container">
        {offers.map((offer) => (
          <div className="card" key={offer.id}>
            <img src={offer.image_url} alt={offer.title} />
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersAndDiscounts;
