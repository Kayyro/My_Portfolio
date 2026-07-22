import './Footer.scss';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__name">Robin Estebe</p>
        <p className="footer__copy">© 2026 — Développeur Full-Stack Junior</p>
        <div className="footer__links">
          <a href="https://github.com/RobinE0810" target="_blank" rel="noopener noreferrer" className="footer__link">GitHub</a>
          <a href="mailto:robin.estebe8@gmail.com" className="footer__link">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;