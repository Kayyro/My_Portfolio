import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.scss';

function Header() {
  // État pour savoir si le menu mobile est ouvert ou non
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Fonction pour basculer l'état
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Fonction pour fermer le menu lorsqu'on clique sur un lien
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink to="/" className="header__logo" onClick={closeMenu}>
          RE<span className="header__logo-accent">.</span>
        </NavLink>

        {/* Bouton Burger : visible uniquement sur mobile */}
        <button 
          className={`header__burger ${isMenuOpen ? 'header__burger--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu de navigation"
        >
          <span className="header__burger-line"></span>
          <span className="header__burger-line"></span>
          <span className="header__burger-line"></span>
        </button>

        {/* Navigation : on lui ajoute la classe active si isMenuOpen est vrai */}
        <nav className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`}>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'}
            onClick={closeMenu}
          >
            À propos
          </NavLink>
          <NavLink 
            to="/skills" 
            className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'}
            onClick={closeMenu}
          >
            Compétences
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'}
            onClick={closeMenu}
          >
            Projets
          </NavLink>
          <NavLink 
            to="/timeline" 
            className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'}
            onClick={closeMenu}
          >
            Parcours
          </NavLink>
          <NavLink 
            to="/contact" 
            className="header__link header__link--cta"
            onClick={closeMenu}
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;