import { useState } from 'react'

const projects = [
  {
    title: 'Solar Panel Tracking System',
    description: 'Pipeline complet de Domain Adaptation (Sim-to-Real) : collecte de +1K images réelles, annotation automatique via SPA (NREL PVWatts). CNN de régression prédisant azimut/élévation, exporté en TFLite et intégré à Unity via socket TCP.',
    main: '/solar-main.PNG',
    images: ['/solar-1.PNG', '/solar-2.PNG', '/solar-3.PNG'],
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'TFLite', 'Unity', 'C#']
  },
  {
    title: 'Natours REST API',
    description: "API RESTful complète avec architecture MVC, authentification JWT, gestion d'erreurs globale et pagination avancée.",
    main: '/natours-main.PNG',
    images: ['/natours-1.PNG', '/natours-2.PNG'],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT']
  },
  {
    title: 'GoldenHunt',
    description: 'Plateforme full-stack de mise en relation entre freelancers et clients. Gestion des profils, offres et matching.',
    main: '/goldenhunt-main.PNG',
    images: ['/goldenhunt-1.PNG', '/goldenhunt-2.PNG', '/goldenhunt-3.PNG'],
    tags: ['React.js', 'Next.js', 'Node.js', 'MongoDB']
  },
  {
    title: 'Site Web iPolystudio',
    description: 'Site vitrine et portfolio avec design responsive, animations fluides et optimisation SEO complète.',
    main: '/ipolystudio-main.PNG',
    images: ['/ipolystudio-1.PNG', '/ipolystudio-2.PNG', '/ipolystudio-3.PNG'],
    tags: ['React.js', 'Next.js', 'HTML/CSS', 'JavaScript']
  }
]

function Modal({ project, onClose }) {
  const allImages = [project.main, ...project.images]
  const [activeImg, setActiveImg] = useState(0)

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-left">
          <img src={allImages[activeImg]} alt={project.title} className="modal-main-img" />
          <div className="modal-thumbs">
            {allImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt=""
                className={`modal-thumb ${activeImg === i ? 'active' : ''}`}
                onClick={() => setActiveImg(i)}
              />
            ))}
          </div>
        </div>
        <div className="modal-right">
          <p className="modal-label">PROJET</p>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-desc">{project.description}</p>
          <div className="tag-list">
            {project.tags.map((tag, i) => (
              <span className="tag" key={i}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects">
      {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
      {projects.map((proj, i) => (
        <div className="proj-card" key={i} onClick={() => setSelected(proj)}>
          <div className="proj-img-wrapper">
            <img src={proj.main} alt={proj.title} className="proj-img" />
          </div>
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