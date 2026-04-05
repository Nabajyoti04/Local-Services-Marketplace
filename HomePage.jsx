import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import ServiceCard from '../components/services/ServiceCard';
import './HomePage.css';

const CATEGORIES = [
  { name: 'Electrician',   icon: '⚡', color: '#F59E0B' },
  { name: 'Plumber',       icon: '🔧', color: '#3B82F6' },
  { name: 'Tutor',         icon: '📚', color: '#8B5CF6' },
  { name: 'Gym Trainer',   icon: '💪', color: '#EF4444' },
  { name: 'Carpenter',     icon: '🪚', color: '#92400E' },
  { name: 'Beautician',    icon: '💄', color: '#EC4899' },
  { name: 'Mechanic',      icon: '🔩', color: '#6B7280' },
  { name: 'Chef',          icon: '👨‍🍳', color: '#F97316' },
  { name: 'Photographer',  icon: '📷', color: '#06B6D4' },
  { name: 'AC Repair',     icon: '❄️', color: '#0EA5E9' },
  { name: 'Yoga Instructor',icon: '🧘', color: '#10B981' },
  { name: 'Tailor',        icon: '🪡', color: '#A855F7' },
];

const STATS = [
  { value: '500+', label: 'Service Providers' },
  { value: '8',    label: 'NE States Covered' },
  { value: '2000+',label: 'Happy Customers' },
  { value: '4.8★', label: 'Average Rating' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch]     = useState('');
  const [city, setCity]         = useState('');
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    servicesAPI.getAll({ featured: true, limit: 6 })
      .then(res => setFeatured(res.services || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (city)   params.set('city', city);
    navigate(`/services?${params.toString()}`);
  };

  const handleCategory = (cat) => {
    navigate(`/services?category=${encodeURIComponent(cat)}`);
  };

  return (
    <div className="home-page">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <div className="hero-badge">🌿 Northeast India's #1 Local Services Platform</div>
          <h1 className="hero-title">
            Find Trusted Local<br />
            <span className="hero-highlight">Service Experts</span><br />
            Near You
          </h1>
          <p className="hero-subtitle">
            Connect with verified electricians, tutors, trainers, and 20+ more service providers
            across Assam, Nagaland, Manipur & all 8 NE states.
          </p>

          <form className="search-bar" onSubmit={handleSearch}>
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="What service do you need?"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="search-divider" />
            <div className="search-input-wrap">
              <span className="search-icon">📍</span>
              <input
                type="text"
                placeholder="Your city (e.g. Guwahati)"
                value={city}
                onChange={e => setCity(e.target.value)}
                className="search-input"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg search-btn">
              Search
            </button>
          </form>

          <div className="hero-tags">
            {['Electrician', 'Tutor', 'Gym Trainer', 'Plumber', 'AC Repair'].map(tag => (
              <button key={tag} onClick={() => handleCategory(tag)} className="hero-tag">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-bar">
        <div className="container stats-inner">
          {STATS.map(s => (
            <div key={s.label} className="stat-item">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">Find experts for every need in your area</p>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <button
                key={cat.name}
                className="category-card"
                onClick={() => handleCategory(cat.name)}
                style={{ '--cat-color': cat.color }}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-name">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Services ── */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">⭐ Featured Services</h2>
              <p className="section-subtitle">Top-rated providers in your region</p>
            </div>
            <button className="btn btn-outline" onClick={() => navigate('/services')}>
              View All →
            </button>
          </div>
          {loading ? (
            <div className="loading-screen"><div className="spinner" /></div>
          ) : featured.length > 0 ? (
            <div className="grid-3">
              {featured.map(s => <ServiceCard key={s._id} service={s} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">🛠️</div>
              <h3>Services coming soon!</h3>
              <p>Be the first to list your service on Seva Northeast.</p>
              <button className="btn btn-primary" style={{ marginTop: 16 }}
                onClick={() => navigate('/register')}>
                Become a Provider
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="section how-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>How It Works</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Book a service in 3 simple steps</p>
          <div className="steps-grid">
            {[
              { step: '01', icon: '🔍', title: 'Search', desc: 'Find the service you need in your city or district across Northeast India.' },
              { step: '02', icon: '📅', title: 'Book', desc: 'Choose a date, time, and provider. Confirm your booking instantly.' },
              { step: '03', icon: '✅', title: 'Done', desc: 'The provider arrives at your location. Pay after the work is done.' },
            ].map(s => (
              <div key={s.step} className="step-card">
                <div className="step-number">{s.step}</div>
                <div className="step-icon">{s.icon}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Are you a service provider?</h2>
            <p>Join hundreds of providers already growing their business on Seva Northeast. Free to list, pay only on booking.</p>
          </div>
          <button className="btn btn-accent btn-lg" onClick={() => navigate('/register?role=provider')}>
            List Your Service Free →
          </button>
        </div>
      </section>
    </div>
  );
}
