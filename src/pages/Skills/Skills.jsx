import './Skills.scss';

const techSkills = [
  { category: 'Front-End', items: ['React 19', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Sass', 'Vite'] },
  { category: 'Back-End', items: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt', 'REST API'] },
  { category: 'Outils', items: ['Git', 'GitHub', 'VS Code', 'Emacs', 'Figma', 'Postman'] },
  { category: 'Langages', items: ['C', 'C++', 'JavaScript', 'Bash'] },
];

const softSkills = [
  'Autonomie',
  'Travail en équipe',
  'Rigueur technique',
  'Gestion de projet',
  'Capacité d\'adaptation',
  'Curiosité',
];

function Skills() {
  return (
    <section className="skills">
      <div className="skills__inner">
        <h1 className="skills__title">Mes <span className="skills__accent">compétences</span></h1>

        <div className="skills__section">
          <h2 className="skills__subtitle">Stack technique</h2>
          <div className="skills__grid">
            {techSkills.map((group) => (
              <div key={group.category} className="skills__card">
                <h3 className="skills__card-title">{group.category}</h3>
                <ul className="skills__list">
                  {group.items.map((item) => (
                    <li key={item} className="skills__item">
                      <span className="skills__dot"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="skills__section">
          <h2 className="skills__subtitle">Soft skills</h2>
          <div className="skills__tags">
            {softSkills.map((skill) => (
              <span key={skill} className="skills__tag">{skill}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;