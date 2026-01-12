function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
    // Form submission handled via Formspree or similar service
    const form = event.target
    const formData = new FormData(form)
    
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        alert('Thanks for reaching out! I\'ll get back to you soon.')
        form.reset()
      } else {
        alert('Oops! There was a problem. Please email me directly.')
      }
    }).catch(() => {
      alert('Oops! There was a problem. Please email me directly.')
    })
  }

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <div className="section-header">
            <h2>Let&apos;s Work Together</h2>
            <span className="section-tag">Get in touch</span>
          </div>
          <p className="body-text" style={{ marginBottom: '20px' }}>
            Looking for an intern who ships production-ready code and solves real problems? 
            Let&apos;s talk about how I can contribute to your team.
          </p>
          <ul className="contact-list">
            <li>
              <span className="label">Email</span>
              <a href="mailto:yakshithkm@gmail.com">yakshithkm@gmail.com</a>
            </li>
            <li>
              <span className="label">GitHub</span>
              <a href="https://github.com/yakshithkm" target="_blank" rel="noreferrer">
                github.com/yakshithkm
              </a>
            </li>
            <li>
              <span className="label">LinkedIn</span>
              <a href="https://www.linkedin.com/in/yakshithkm" target="_blank" rel="noreferrer">
                linkedin.com/in/yakshithkm
              </a>
            </li>
          </ul>
          <div style={{ marginTop: '20px' }}>
            <a className="btn" href="/resume.pdf" download style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Download Resume
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me about your project or internship opportunity..."
              required
            />
          </div>
          <button className="btn" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
