import React, { useEffect, useState } from 'react';

const AdminPage = () => {
  const [parties, setParties] = useState([]);
  const [applications, setApplications] = useState([]);
  const [offers, setOffers] = useState([]);
  const [formData, setFormData] = useState({ id: '', name: '', contact: '', email: '', location: '' });
  const [offerData, setOfferData] = useState({ title: '', description: '', image_url: '' });

  const fetchParties = async () => {
    const res = await fetch('http://localhost:9000/admin/pickup-parties');
    const data = await res.json();
    setParties(data);
  };

  const fetchApplications = async () => {
    const res = await fetch('http://localhost:9000/admin/pickup-parties-app');
    const data = await res.json();
    setApplications(data);
  };

  const fetchOffers = async () => {
    const res = await fetch('http://localhost:9000/admin/offers');
    const data = await res.json();
    setOffers(data);
  };

  useEffect(() => {
    fetchParties();
    fetchApplications();
    fetchOffers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:9000/admin/pickup-parties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    fetchParties();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:9000/admin/pickup-parties/${id}`, {
      method: 'DELETE',
    });
    fetchParties();
  };

  const handleUpdate = async (id) => {
    await fetch(`http://localhost:9000/admin/pickup-parties/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    fetchParties();
  };

  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:9000/admin/offers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(offerData),
    });
    setOfferData({ title: '', description: '', image_url: '' });
    fetchOffers();
  };

  const deleteOffer = async (id) => {
    await fetch(`http://localhost:9000/admin/offers/${id}`, { method: 'DELETE' });
    fetchOffers();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOfferChange = (e) => {
    setOfferData({ ...offerData, [e.target.name]: e.target.value });
  };

  return (
    <div className="admin-container font-20">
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
        <br />
        <nav>
          <ul className="navbar">
            <li><a href="/">Home</a></li>
            {/* <li><a href="/register">Register</a></li> */}
            <li><a href="/login">Logout</a></li>
            {/* <li><a href="/info">E-Waste Info</a></li> */}
            {/* <li><a href="/ewaste-details">E-Waste Details</a></li> */}
            {/* <li><a href="/pickup-details">Pick-Up Party</a></li> */}
            {/* <li><a href="/booking-tracking">Booking & Tracking</a></li> */}
            {/* <li><a href="/news">News and Updates</a></li> */}
            {/* <li><a href="/faq">FAQs</a></li> */}
            {/* <li><a href="/business">Business</a></li> */}
            {/* <li><a href="/device-processing">Device Processing</a></li> */}
            {/* <li><a href="/offers">Offers & Discounts</a></li> */}
          </ul>
        </nav>
      </header>

      <h2>Admin Dashboard – Manage Pickup Parties</h2>

      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <td>Enter Pickup-Party ID:</td>
              <td><input name="id" placeholder="ID" style={{ fontSize: 15 }} onChange={handleChange} required /></td>
            </tr>
            <tr>
              <td>Pickup-Party Name:</td>
              <td><input name="name" placeholder="Name" style={{ fontSize: 15 }} onChange={handleChange} required /></td>
            </tr>
            <tr>
              <td>Contact Number:</td>
              <td><input name="contact" placeholder="Contact" style={{ fontSize: 15 }} onChange={handleChange} required /></td>
            </tr>
            <tr>
              <td>Email Address:</td>
              <td><input name="email" placeholder="Email" style={{ fontSize: 15 }} onChange={handleChange} required /></td>
            </tr>
            <tr>
              <td>Location:</td>
              <td><input name="location" placeholder="Location" style={{ fontSize: 15 }} onChange={handleChange} required /></td>
            </tr>
            <tr>
              <td><button type="submit">Insert</button></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </form>

      <h3>Registered Pickup Parties</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Contact</th><th>Email</th><th>Location</th><th>Actions</th>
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
              <td>
                {/* <button onClick={() => handleUpdate(party.id)}>Update</button> */}
                <button onClick={() => handleDelete(party.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Pickup Party Applications from Business Page</h3>
      <table>
        <thead>
          <tr><th>Name</th><th>Contact</th><th>Email</th><th>Location</th></tr>
        </thead>
        <tbody>
          {applications.map((app, idx) => (
            <tr key={idx}>
              <td>{app.name}</td>
              <td>{app.contact}</td>
              <td>{app.email}</td>
              <td>{app.location}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Offers & Discounts</h3>

      <form onSubmit={handleOfferSubmit}>
        <table>
          <tbody>
            <tr>
              <td>Offer Title:</td>
              <td><input name="title" value={offerData.title} onChange={handleOfferChange} required /></td>
            </tr>
            <tr>
              <td>Description:</td>
              <td><input name="description" value={offerData.description} onChange={handleOfferChange} required /></td>
            </tr>
            <tr>
              <td>Image URL:</td>
              <td><input name="image_url" value={offerData.image_url} onChange={handleOfferChange} required /></td>
            </tr>
            <tr>
              <td><button type="submit">Add Offer</button></td>
            </tr>
          </tbody>
        </table>
      </form>

      <table>
        <thead>
          <tr><th>Title</th><th>Description</th><th>Image</th><th>Action</th></tr>
        </thead>
        <tbody>
          {offers.map((offer) => (
            <tr key={offer.id}>
              <td>{offer.title}</td>
              <td>{offer.description}</td>
              <td><a href={offer.image_url} target="_blank" rel="noreferrer">View Image</a></td>
              <td><button onClick={() => deleteOffer(offer.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPage;
