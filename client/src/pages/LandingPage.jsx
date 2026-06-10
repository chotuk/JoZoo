import { Link } from 'react-router-dom';
import './LandingPage.css';

const BIG_FIVE = [
  { emoji: '🦁', name: 'Lion',     latin: 'Panthera leo',           id: 'lion-01'    },
  { emoji: '🐘', name: 'Elephant', latin: 'Loxodonta africana',     id: 'elephant-01'},
  { emoji: '🦏', name: 'Rhino',    latin: 'Ceratotherium simum',    id: 'rhino-01'   },
  { emoji: '🐆', name: 'Leopard',  latin: 'Panthera pardus',        id: 'leopard-01' },
  { emoji: '🐃', name: 'Buffalo',  latin: 'Syncerus caffer',        id: 'buffalo-01' },
];

export default function LandingPage() {
  return (
    <div className="landing">

      {/* Hero */}
      <div className="landing-hero">
        <div className="landing-logo">
          {/* Placeholder until JCPZ supplies logo */}
          <div className="logo-mark">🦒</div>
          <div className="logo-text">
            <span className="logo-main">Joburg Zoo</span>
            <span className="logo-sub">Official Visitor App</span>
          </div>
        </div>

        <h1 className="landing-tagline">
          Africa's wildlife.<br />In your hands.
        </h1>
        <p className="landing-desc">
          Your free digital guide to the Johannesburg Zoo — live map, animal profiles,
          daily feeding schedules and more.
        </p>

        <Link to="/map" className="landing-cta">
          Explore the Zoo →
        </Link>

        <p className="landing-no-download">No download required · Works on any smartphone</p>
      </div>

      {/* Big Five */}
      <div className="big-five-section">
        <h2 className="big-five-title">Meet the Big Five</h2>
        <p className="big-five-sub">Find them all during your visit</p>

        <div className="big-five-grid">
          {BIG_FIVE.map(animal => (
            <Link key={animal.id} to={`/animals/${animal.id}`} className="big-five-card">
              <div className="bf-emoji">{animal.emoji}</div>
              <div className="bf-name">{animal.name}</div>
              <div className="bf-latin">{animal.latin}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <div className="feature">
          <span className="feature-icon">🗺️</span>
          <div>
            <strong>Live GPS Map</strong>
            <p>Know exactly where every animal is, with turn-by-turn directions through the Zoo.</p>
          </div>
        </div>
        <div className="feature">
          <span className="feature-icon">📷</span>
          <div>
            <strong>QR Animal Profiles</strong>
            <p>Scan the code at any enclosure to instantly learn about that animal.</p>
          </div>
        </div>
        <div className="feature">
          <span className="feature-icon">📅</span>
          <div>
            <strong>Today's Schedule</strong>
            <p>Never miss a feeding or keeper talk — see what's on right now.</p>
          </div>
        </div>
      </div>

      {/* Contact / footer */}
      <div className="landing-footer">
        <div className="footer-zoo">
          <strong>Johannesburg Zoo</strong>
          <p>Herman Eckard Avenue, Parkview, Johannesburg</p>
          <p>📞 (011) 646-2000</p>
          <a href="https://www.joburgzoo.co.za" className="footer-link">www.joburgzoo.co.za</a>
        </div>

        <div className="footer-divider" />

        <div className="footer-kit">
          <strong>App developed by</strong>
          <div className="kit-brand">KIT Systems</div>
          <p>Automation &amp; Electrical Engineering</p>
          <p>Johannesburg, South Africa</p>
          <a href="mailto:kit@kitsystems.co.za" className="footer-link">kit@kitsystems.co.za</a>
          <a href="tel:+27825761151" className="footer-link">+27 82 576 1151</a>
        </div>

        <p className="footer-copy">© 2026 Johannesburg City Parks and Zoo. All rights reserved.</p>
      </div>

    </div>
  );
}
