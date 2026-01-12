import profileImg from '../assets/me.png'

function Hero() {
  return (
    <section className="section hero" id="top">
      <div className="container hero-grid">
        <div className="hero-media">
          <img className="portrait" src={profileImg} alt="Yakshith KM portrait" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Full-Stack Developer</p>
          <h1>Yakshith K M</h1>
          <p className="subtitle">
            CS Engineering student who shipped 2 production tools used by 500+ students—
            specializing in data dashboards and AI-powered automation that solve real campus problems.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4</div>
              <div className="stat-label">Production Apps</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">40%</div>
              <div className="stat-label">Time Saved</div>
            </div>
          </div>
          <div className="cta-group">
            <a className="btn" href="#projects">
              View Projects
            </a>
            <a className="btn btn-secondary" href="#contact">
              Get In Touch
            </a>
            <a className="btn btn-outline" href="/resume.pdf" download>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Resume
            </a>
          </div>
        </div>
        <div className="hero-card">
          <p>
            I focus on full-stack tools that deliver measurable impact—React + Node.js for speed, 
            Python + AI when automation makes sense. I turn complex problems into intuitive solutions 
            that people actually use.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
