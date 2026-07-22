import { Link } from 'react-router-dom';
import './Home.scss';

function Home() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__hello">Bonjour, je suis</p>
        <h1 className="hero__name">Robin Estebe</h1>
        <h2 className="hero__title">
          Développeur <span className="hero__accent">Full-Stack</span> Junior
        </h2>
          <p className="hero__description">
            Passionné par la création de solutions web de bout en bout —
            de l'API REST à l'interface React.
            Basé à Marseille, je recherche une alternance en développement Full-Stack.
          </p>
        <div className="hero__cta">
          <Link to="/projects" className="btn btn--primary">
            Voir mes projets
          </Link>
          <Link to="/contact" className="btn btn--outline">
            Me contacter
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;