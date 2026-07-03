import './Timeline.scss';

const events = [
  {
    id: 1,
    date: '2022 — 2025',
    title: 'Epitech Technology',
    subtitle: 'Parcours Grande École — 2ème année',
    description: 'Deux ans de formation intensive axée sur la rigueur technique du C/C++, l\'algorithmique et la gestion de projets en équipe. Fondations solides en programmation système.',
    type: 'formation',
  },
  {
    id: 2,
    date: 'Juillet — Octobre 2024',
    title: 'Stage Développeur Front-End',
    subtitle: 'Sokeo — Marseille',
    description: 'Développement en autonomie des interfaces d\'un CRM sur mesure pour la Compagnie des Autocars. Intégration de la signature électronique et du pilotage analytique avec React 19 et Vite.',
    type: 'experience',
  },
  {
    id: 3,
    date: '2025 — 2026',
    title: 'OpenClassrooms',
    subtitle: 'Formation Développeur Web — Titre RNCP',
    description: 'Formation de 6 mois en développement web (JS/HTML/CSS/React/Vite/Node.js). Réalisation de 7 projets concrets : Sophie Bluel, Kasa, Mon Vieux Grimoire et ce portfolio.',
    type: 'formation',
  },
  {
    id: 4,
    date: 'Depuis 2026',
    title: 'Epitech Technology',
    subtitle: 'Rentrée en Bachelor 3',
    description: 'Reprise du parcours Grande École en 3ème année (Bachelor), en parallèle de la recherche d\'une alternance de 12 mois en développement Full-Stack.',
    type: 'formation',
  },
];

function Timeline() {
  return (
    <section className="timeline">
      <div className="timeline__inner">
        <h1 className="timeline__title">Mon <span className="timeline__accent">parcours</span></h1>

        <div className="timeline__list">
          {events.map((event, index) => (
            <div key={event.id} className={`timeline__item timeline__item--${event.type}`}>
              <div className="timeline__marker">
                <div className="timeline__dot"></div>
                {index < events.length - 1 && <div className="timeline__line"></div>}
              </div>
              <div className="timeline__content">
                <span className="timeline__date">{event.date}</span>
                <h2 className="timeline__event-title">{event.title}</h2>
                <h3 className="timeline__event-subtitle">{event.subtitle}</h3>
                <p className="timeline__event-description">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;