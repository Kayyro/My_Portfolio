import './About.scss';

function About() {
  return (
    <section className="about">
      <div className="about__inner">
        <h1 className="about__title">À <span className="about__accent">propos</span></h1>

        <div className="about__pitch">

          <div className="about__block">
            <span className="about__number">01</span>
            <div>
              <h2 className="about__subtitle">Qui suis-je ?</h2>
              <p className="about__text">
                Bonjour, je suis Robin Estebe, développeur Web Junior en cours de spécialisation
                Full-Stack, avec un goût particulier pour les interfaces React modernes et réactives.
              </p>
            </div>
          </div>

          <div className="about__block">
            <span className="about__number">02</span>
            <div>
              <h2 className="about__subtitle">Parcours et légitimité</h2>
              <p className="about__text">
                Après deux ans à Epitech Technology Marseille, j'ai posé des bases solides en
                algorithmique et en rigueur technique avec le C/C++. C'est en complétant ce socle
                par une formation OpenClassrooms (titre RNCP Développeur Web) que j'ai découvert
                ma vraie passion : construire des produits web de bout en bout, de l'API à l'interface.
              </p>
            </div>
          </div>

          <div className="about__block">
            <span className="about__number">03</span>
            <div>
              <h2 className="about__subtitle">Stack technique</h2>
              <p className="about__text">
                Je maîtrise React 19, JavaScript, HTML5/CSS3 ainsi que Node.js, Express et MongoDB
                côté back-end. Mon expérience la plus marquante : un stage chez Sokeo où j'ai
                développé en autonomie les interfaces d'un CRM sur mesure pour la Compagnie des
                Autocars, intégrant signature électronique et pilotage analytique avec React et Vite.
              </p>
            </div>
          </div>

          <div className="about__block">
            <span className="about__number">04</span>
            <div>
              <h2 className="about__subtitle">Projets marquants</h2>
              <p className="about__text">
                Mon projet le plus représentatif est Mon Vieux Grimoire — une API REST complète
                en Node.js/Express/MongoDB avec authentification JWT, gestion sécurisée des mots
                de passe via bcrypt et optimisation des images en WebP (approche Green Code).
                Un projet qui illustre ma capacité à construire un back-end robuste et sécurisé
                de A à Z.
              </p>
            </div>
          </div>

          <div className="about__block">
            <span className="about__number">05</span>
            <div>
              <h2 className="about__subtitle">Approche et différenciation</h2>
              <p className="about__text">
                Mon passage par Epitech m'a appris à raisonner comme un développeur système avant
                d'écrire la moindre ligne d'interface : je décompose, j'optimise, je teste. Cette
                rigueur algorithmique, alliée à ma sensibilité pour le design d'interface, me permet
                d'aborder chaque projet avec autonomie et méthode, du cahier des charges à la mise
                en production.
              </p>
            </div>
          </div>

          <div className="about__block">
            <span className="about__number">06</span>
            <div>
              <h2 className="about__subtitle">Projection et ambitions</h2>
                <p className="about__text">
                Je recherche une alternance pour mettre cette polyvalence Full-Stack
                au service d'une équipe, idéalement dans la région Aix-Marseille,
                où je pourrai continuer à monter en compétences sur des architectures
                back-end robustes tout en perfectionnant mes interfaces React.
                À terme, j'envisage de poursuivre en Master pour approfondir
                mon expertise et évoluer vers des responsabilités techniques plus avancées.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;