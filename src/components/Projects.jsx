function Projects({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2>Projects</h2>
          <span className="section-tag">Selected work</span>
        </div>
        <div className="card-grid">
          {projects.map((project) => (
            <article className="card" key={project.title}>
              <div className="card-head">
                <h3>{project.title}</h3>
                <p className="card-description">{project.description}</p>
              </div>
              <ul className="tag-list">
                {project.tech.map((stackItem) => (
                  <li key={stackItem}>{stackItem}</li>
                ))}
              </ul>
              <div className="card-actions">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
