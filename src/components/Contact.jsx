function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <div className="section-header">
            <h2>Contact</h2>
            <span className="section-tag">Let&apos;s connect</span>
          </div>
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
              rows="4"
              placeholder="Tell me about your project or opportunity"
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
