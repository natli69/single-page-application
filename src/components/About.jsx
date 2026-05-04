function About({ onContact }) {
  return (
    <section id="about" className="about container-card">
      <div className="section-title">About</div>
      <div className="about-grid">
        <div>
          <h2>Design systems that feel human.</h2>
          <p className="text-muted">
            I build digital experiences with strong component hierarchies and clear state flows. Each section is
            designed with reuse and accessibility in mind, so the portfolio works beautifully on any device.
          </p>
          <ul className="about-list">
            <li>Responsive UI and modern layouts</li>
            <li>Reusable components with props</li>
            <li>Interactive event-driven controls</li>
          </ul>
          <button type="button" className="secondary-button" onClick={onContact}>
            Start a project
          </button>
        </div>
        <div className="skill-panel">
          <h3>Core strengths</h3>
          <div className="skill-badges">
            <span>React</span>
            <span>State</span>
            <span>UX</span>
            <span>Responsive</span>
            <span>Animation</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
