const projects = [
  {
    year: '2026',
    title: 'Solar Panel Tracking System',
    description: 'Pipeline complet de Domain Adaptation (Sim-to-Real) : collecte de +1K images réelles, annotation automatique via SPA (NREL PVWatts). CNN de régression prédisant azimut/élévation, exporté en TFLite et intégré à Unity via socket TCP.',
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'TFLite', 'Unity', 'C#']
  },
  {
    year: '2026',
    title: 'Natours REST API',
    description: 'API RESTful complète avec architecture MVC, authentification JWT, gestion d\'erreurs globale et pagination avancée.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT']
  },
  {
    year: '2025',
    title: 'GoldenHunt',
    description: 'Plateforme full-stack de mise en relation entre freelancers et clients. Gestion des profils, offres et matching.',
    tags: ['React.js', 'Next.js', 'Node.js', 'MongoDB']
  },
  {
    year: '2025',
    title: 'Site Web iPolystudio',
    description: 'Site vitrine et portfolio avec design responsive, animations fluides et optimisation SEO complète.',
    tags: ['React.js', 'Next.js', 'HTML/CSS', 'JavaScript']
  }
]

function Projects() {
  return (
    <section id="projects">
      {projects.map((proj, i) => (
        <div className="proj-card" key={i}>
          <div className="proj-year">{proj.year}</div>
          <div className="proj-content">
            <h3>{proj.title} <span className="arrow">↗</span></h3>
            <p>{proj.description}</p>
            <div className="tag-list">
              {proj.tags.map((tag, j) => (
                <span className="tag" key={j}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Projects