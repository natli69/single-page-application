function Hero({ onExplore }) {
  return (
    <section id="home" className="hero container-card">
      <div className="hero-copy">
        <p className="eyebrow">React Portfolio Platform</p>
        <h1>Build emotional connections with clear visual storytelling.</h1>
        <p className="text-muted">
          A dynamic single page application built with reusable React components, state-driven navigation,
          and polished responsive design.
        </p>
        <div className="hero-actions">
          <button type="button" className="primary-button" onClick={onExplore}>
            Explore projects
          </button>
          <a className="secondary-link" href="#contact">
            Contact me
          </a>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat-card">
          <span>20+</span>
          <p>Projects delivered</p>
        </div>
        <div className="stat-card">
          <span>5</span>
          <p>Reusable components</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
