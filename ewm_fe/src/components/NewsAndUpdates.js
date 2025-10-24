import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const News = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          'https://newsapi.org/v2/everything?q=e-waste&sortBy=publishedAt&apiKey=b190f4acdf5d4bf0843161e380c50093'
        );
        const data = await res.json();
        setArticles(data.articles || []);
      } catch (err) {
        console.error('Failed to fetch news:', err);
        // Fallback data if API fails
        setArticles([
          {
            title: "Global E-Waste Generation Reaches Record High",
            description: "New report shows e-waste generation increased by 21% in the last five years, highlighting the urgent need for better recycling infrastructure.",
            urlToImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
            url: "#",
            publishedAt: "2024-01-15"
          },
          {
            title: "Innovative E-Waste Recycling Technologies Emerge",
            description: "Breakthrough technologies are making e-waste recycling more efficient and environmentally friendly than ever before.",
            urlToImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400",
            url: "#",
            publishedAt: "2024-01-14"
          },
          {
            title: "Government Announces New E-Waste Management Policies",
            description: "New regulations aim to improve e-waste collection and recycling rates across the country.",
            urlToImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
            url: "#",
            publishedAt: "2024-01-13"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
          <h1 className="hero-title">Latest News & Updates</h1>
          <p className="hero-subtitle">
            Stay informed about the latest developments in e-waste management and recycling
          </p>
        </div>

        {/* News Grid */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">E-Waste News & Insights</h2>
            <p className="card-subtitle">Latest updates from around the world</p>
          </div>
          
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading latest news...</p>
            </div>
          ) : (
            <div className="news-grid">
              {articles.map((article, index) => (
                <div key={index} className="news-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="news-image-container">
                    {article.urlToImage && (
                      <img src={article.urlToImage} alt="news" className="news-image" />
                    )}
                    <div className="news-date">
                      {formatDate(article.publishedAt)}
                    </div>
                  </div>
                  <div className="news-content">
                    <h3 className="news-title">{article.title}</h3>
                    <p className="news-description">{article.description}</p>
                    <a 
                      href={article.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="news-link"
                    >
                      <span>Read Full Article</span>
                      <span className="arrow">→</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <div className="card">
          <div className="newsletter-section text-center">
            <h2>Stay Updated</h2>
            <p>Subscribe to our newsletter for the latest e-waste management news and tips.</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="form-input"
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .news-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .news-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .news-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .news-image-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .news-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .news-card:hover .news-image {
          transform: scale(1.05);
        }

        .news-date {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .news-content {
          padding: 2rem;
        }

        .news-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .news-description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .news-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          padding: 0.75rem 1rem;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
          border-radius: 10px;
        }

        .news-link:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: translateX(5px);
        }

        .arrow {
          font-size: 1.2rem;
          transition: transform 0.3s ease;
        }

        .news-link:hover .arrow {
          transform: translateX(5px);
        }

        .loading-container {
          text-align: center;
          padding: 4rem 2rem;
        }

        .loading-spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .newsletter-section {
          padding: 3rem 2rem;
        }

        .newsletter-section h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(45deg, #2c3e50, #34495e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .newsletter-section p {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 2rem;
        }

        .newsletter-form {
          display: flex;
          gap: 1rem;
          max-width: 500px;
          margin: 0 auto;
          flex-wrap: wrap;
        }

        .newsletter-form .form-input {
          flex: 1;
          min-width: 250px;
        }

        @media (max-width: 768px) {
          .news-grid {
            grid-template-columns: 1fr;
          }
          
          .newsletter-form {
            flex-direction: column;
          }
          
          .newsletter-section h2 {
            font-size: 2rem;
          }
          
          .news-title {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default News;
