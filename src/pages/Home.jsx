
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home wrap">
      <div className="hero-content">
        <span className="section-label">COMPUTER ENGINEERING STUDENT</span>

        <h1>
          Hello, I'm
          <br />
          Mukhammadamin<span className="hero-dot">.</span>
        </h1>

        <p className="hero-description">
          I build things for the web, explore backend development
          and learn how AI can shape the future.
        </p>

        <div className="hero-info">
          <span>📍 Based in South Korea</span>
          <span>✦ Gachon University</span>
        </div>

        <div className="hero-buttons">
          <Link to="/projects" className="btn-primary">
            Explore my work ↗
          </Link>

          <Link to="/contact" className="btn-secondary">
            Contact me
          </Link>
        </div>

        <div className="hero-tags">
          <span>WEB DEVELOPMENT</span>
          <span>BACKEND</span>
          <span>ARTIFICIAL INTELLIGENCE</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-frame">
          <img
            src="/Portfolio/photo_2026-10-04_17-32-28.jpg"
            alt="Mukhammadamin"
            className="hero-image"
          />
        </div>

        <div className="floating-card focus-card">
          <span className="card-icon">✳</span>
          <div>
            <strong>Current Focus</strong>
            <p>Web & Backend</p>
          </div>
        </div>

        <div className="floating-card learning-card">
          <span className="status-dot"></span>
          <div>
            <strong>Always Learning</strong>
            <p>Building something new</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
