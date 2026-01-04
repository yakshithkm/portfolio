function Skills({ skills }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2>Skills</h2>
          <span className="section-tag">What I work with</span>
        </div>
        <div className="skills-grid">
          {Object.entries(skills).map(([area, list]) => (
            <div className="skill-card" key={area}>
              <h3>{area}</h3>
              <ul>
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
