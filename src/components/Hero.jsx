function Hero() {
  return (
    <section className="section hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Portfolio</p>
          <h1>Yakshith KM</h1>
          <p className="subtitle">
            Computer Science &amp; Engineering student and full-stack developer focused
            on building thoughtful, reliable web experiences.
          </p>
          <div className="cta-group">
            <a className="btn" href="#projects">
              View Projects
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact
            </a>
          </div>
        </div>
        <div className="hero-card">
          <p>
            I enjoy turning ideas into fast, accessible products. I work across the stack,
            from clean UI systems to robust APIs, with an emphasis on collaboration and
            continuous improvement.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
