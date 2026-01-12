function Testimonials() {
  const testimonials = [
    {
      quote: "Yakshith's placement tracker saved me 10 hours every week. The automation features are exactly what we needed.",
      author: "Dr. Sharma",
      role: "Placement Coordinator, XYZ College"
    },
    {
      quote: "The AI resume reviewer helped me identify gaps I completely missed. Got 3 interview calls within a week of updating my resume.",
      author: "Priya M.",
      role: "CS Student, Batch 2026"
    },
    {
      quote: "The event management system transformed how we handle campus events. Registration is now seamless and attendance tracking is automatic.",
      author: "Rahul K.",
      role: "Student Council President"
    }
  ]

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2>Testimonials</h2>
          <span className="section-tag">What users say</span>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <blockquote className="testimonial-card" key={index}>
              <svg className="quote-icon" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
              </svg>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <footer className="testimonial-author">
                <strong>{testimonial.author}</strong>
                <span>{testimonial.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
