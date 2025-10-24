import React, { useState, useEffect } from 'react';

const containerStyle = {
  width: '100%',
  height: '400px',
  backgroundColor: '#e0e0e0',
  position: 'relative',
  marginTop: '20px',
  border: '2px dashed #aaa',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center'
};

const BookingTracking = () => {
  const [bookingDetails, setBookingDetails] = useState({
    email: '',
    pickupDate: '',
    partyId: '',
  });

  const [pickupParties, setPickupParties] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMockParties = async () => {
      try {
        const res = await fetch('http://localhost:9000/admin/pickup-parties');
        const parties = await res.json();
        setPickupParties(parties);
      } catch (error) {
        console.error('Error fetching pickup parties:', error);
      }
    };

    fetchMockParties();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails({ ...bookingDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:9000/bookingTracking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingDetails),
      });
      setMessage('Booking successfully recorded!');
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error occurred while processing your request.');
    }
  };

  const handleMarkerClick = (party) => {
    setSelected(party);
    setBookingDetails((prev) => ({
      ...prev,
      partyId: party.id,
    }));
  };

  return (
    <div className="booking-container font-20">
      <style>{`
        .font-20 {
          font-family: Arial, sans-serif;
        }
        table {
          width: 100%;
          margin-top: 20px;
          border-collapse: collapse;
        }
        table, th, td {
          border: 1px solid black;
        }
        td, th {
          padding: 10px;
          text-align: left;
        }
        input {
          width: 100%;
          padding: 6px;
        }
        button {
          padding: 6px 12px;
          font-size: 18px;
          margin-right: 5px;
        }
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
            <li><a href="/login">Logout</a></li>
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

      <h2>Book and Track E-Waste Pickup</h2>

      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <td>Enter your registered email:</td>
              <td>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={bookingDetails.email}
                  style={{ fontSize: 15 }}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>Enter booking date:</td>
              <td>
                <input
                  type="date"
                  name="pickupDate"
                  value={bookingDetails.pickupDate}
                  style={{ fontSize: 15 }}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>Pickup Party ID (auto-filled on map selection):</td>
              <td>
                <input
                  type="text"
                  name="partyId"
                  placeholder="Pickup Party ID"
                  value={bookingDetails.partyId}
                  style={{ fontSize: 15 }}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>
                <button type="submit">Submit</button>
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </form>

      {message && <p style={{ color: 'green' }}>{message}</p>}

      <h3>Select Pickup Party from Mock Map</h3>
      <div style={containerStyle}>
        {pickupParties.map((party) => (
          <div
            key={party.id}
            onClick={() => handleMarkerClick(party)}
            style={{
              backgroundColor: '#4CAF50',
              color: 'white',
              padding: '10px',
              margin: '10px',
              borderRadius: '10px',
              cursor: 'pointer',
              width: '200px',
              textAlign: 'center',
              boxShadow: '2px 2px 8px rgba(0,0,0,0.2)',
            }}
          >
            <strong>{party.name}</strong>
            <br />
            ID: {party.id}
            <br />
            📍 {party.location}
          </div>
        ))}
      </div>

      {selected && (
        <div
          style={{
            marginTop: '20px',
            background: '#f9f9f9',
            padding: '15px',
            border: '1px solid #ccc',
          }}
        >
          <strong>Selected Party:</strong>
          <br />
          Name: {selected.name}
          <br />
          ID: {selected.id}
          <br />
          Location: {selected.location}
        </div>
      )}
    </div>
  );
};

export default BookingTracking;
