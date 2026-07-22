import { useState } from 'react';
import FilterButton from '../../components/Button/FilterButton'; // Ajuste le chemin selon ton architecture
import './Projects.scss';

const projects = [
  {
    id: 1,
    title: 'Mon Vieux Grimoire',
    type: 'Back-End',
    description: 'API REST complète pour une application de notation de livres. Authentification JWT, gestion sécurisée des mots de passe et optimisation des images en WebP (Green Code).',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt', 'Multer', 'Sharp'],
    github: 'https://github.com/RobinE0810/MonVieuxGrimoire-',
    demo: null,
  },
  {
    id: 2,
    title: 'Kasa',
    type: 'Front-End',
    description: 'Application front-end de location immobilière entre particuliers. Interface React avec navigation multi-pages, galerie d\'images interactive et composants réutilisables.',
    stack: ['React', 'Vite', 'React Router', 'Sass'],
    github: 'https://github.com/RobinE0810/kasa',
    demo: null,
  },
  {
    id: 3,
    title: 'Sophie Bluel',
    type: 'Front-End',
    description: 'Portfolio dynamique pour une architecte d\'intérieur. Galerie filtrable, authentification JWT et interface d\'administration en modal, développés en JavaScript natif.',
    stack: ['JavaScript ES6+', 'HTML5', 'CSS3', 'Fetch API', 'JWT'],
    github: 'https://github.com/RobinE0810/Portfolio-architecte-sophie-bluel',
    demo: null,
  },
];

function Projects() {
  // etape 1 : declarer l'etat pour la categorie selectioner
  const [activeFilter, setActiveFilter] = useState('Tous');

  // etape 2 : definir la liste des filtres disponibles
  const filters = ['Tous', 'Front-End', 'Back-End'];

  // etape 3 : filtrer le tableau de projets dynamiquement
  const filteredProjects = activeFilter === 'Tous' 
    ? projects 
    : projects.filter(project => project.type === activeFilter);

  return (
    <section className="projects">
      <div className="projects__inner">
        <h1 className="projects__title">Mes <span className="projects__accent">projets</span></h1>

        {/* barre des filtres */}
        <div className="projects__filters">
          {filters.map((filter) => (
            <FilterButton
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>

        {/* grille des projets filtrés */}
        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__header">
                <span className="project-card__type">{project.type}</span>
                <h2 className="project-card__title">{project.title}</h2>
              </div>

              <p className="project-card__description">{project.description}</p>

              <ul className="project-card__stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="project-card__tech">{tech}</li>
                ))}
              </ul>

              <div className="project-card__links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link">
                    GitHub →
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--demo">
                    Démo live →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;