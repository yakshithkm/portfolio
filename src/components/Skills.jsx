function Skills({ skills }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2>Skills</h2>
          <span className="section-tag">Technical expertise</span>
        </div>
        <div className="skills-grid">
          {Object.entries(skills).map(([area, data]) => (
            <div className="skill-card" key={area}>
              <div className="skill-header">
                <h3>{area}</h3>
                <span className="proficiency-badge">{data.proficiency}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-bar-fill" 
                  style={{ width: `${data.proficiency}%` }}
                  aria-label={`${data.proficiency}% proficiency`}
                />
              </div>
              <ul>
                {data.items.map((item) => (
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
