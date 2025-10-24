import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import EWasteHome from './components/EWasteHome';
import UserRegistration from './components/UserRegistration';
import UserLogin from './components/UserLogin';
import EWasteInfo from './components/EWasteInfo';
import EWasteDetails from './components/EWasteDetails';
import PickUpDetails from './components/PickUpDetails';
import BookingTracking from './components/BookingTracking';
import AdminPage from './components/AdminPage';
import NewsAndUpdates from './components/NewsAndUpdates';
import FAQ from './components/FAQ';
import Business from './components/Business';
import DeviceProcessing from './components/DeviceProcessing';
import OffersAndDiscounts from './components/OffersAndDiscounts';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { apiResponse: "" };
  }

  callAPI() {
    fetch("http://localhost:9000/testAPI")
      .then((res) => res.text())
      .then((res) => this.setState({ apiResponse: res }));
  }

  componentDidMount() {
    this.callAPI();
  }

  render() {
    return (
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<EWasteHome />} />
            <Route path="/register" element={<UserRegistration />} />
            <Route path="/login" element={<UserLogin />} />
            <Route path="/info" element={<EWasteInfo />} />
            <Route path="/ewaste-details" element={<EWasteDetails />} />
            <Route path="/pickup-details" element={<PickUpDetails />} />
            <Route path="/booking-tracking" element={<BookingTracking />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/news" element={<NewsAndUpdates />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/business" element={<Business />} />
            <Route path="/device-processing" element={<DeviceProcessing />} />
            <Route path="/offers" element={<OffersAndDiscounts />} />
          </Routes>

          <footer>
            <div className="footer-content">
              <p>&copy; 2025 E-Waste Management</p>
              <div className="contact-info">
                <div className="contact-card">
                  <h3>Aayushi Sanghvi</h3>
                  <p>Email: AAYUSHI.SANGHVI10@nmims.in<br />
                  Contact: +91 93242 85743</p>
                </div>
                <div className="contact-card">
                  <h3>Samarth Samel</h3>
                  <p>Email: SAMARTH.SAMEL72@nmims.in<br />
                  Contact: +91 99303 66803</p>
                </div>
              </div>
            </div>
          </footer>

          {this.state.apiResponse && (
            <div className="api-response">
              <p>{this.state.apiResponse}</p>
            </div>
          )}
        </div>
      </Router>
    );
  }
}

export default App;
