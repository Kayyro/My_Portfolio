import { useState } from 'react';
import './Contact.scss';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // etats pour la validation et le succes
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // supprime l'erreur a partir du mommment ou je tape du texute
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // fonction valdiation manuel 
  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) newErrors.name = 'Le nom est requis.';
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "L'adresse email n'est pas valide.";
    }
    if (!formData.message.trim()) newErrors.message = 'Le message ne peut pas être vide.';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate();

    if (Object.keys(formErrors).length === 0) {
      // sans erreur declanche le client mail
      window.location.href = `mailto:robin.estebe8@gmail.com?subject=Contact de ${formData.name}&body=${formData.message}`;
      
      // afficher le retour visuel
      setIsSubmitted(true);
      
      setFormData({ name: '', email: '', message: '' });
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <section className="contact">
      <div className="contact__inner">
        <h1 className="contact__title">Me <span className="contact__accent">contacter</span></h1>
        <p className="contact__intro">
          Vous avez un projet, une opportunité d'alternance ou simplement envie d'échanger ?
          N'hésitez pas à me contacter.
        </p>

        <div className="contact__wrapper">
          {/*message si formulaire soumis*/}
          {isSubmitted ? (
            <div className="contact__success">
              <h2>Merci {formData.name || 'pour votre message'} ! 🎉</h2>
              <p>Votre client de messagerie vient de s'ouvrir. Si ce n'est pas le cas, vous pouvez m'écrire directement sur l'adresse à droite.</p>
              <button onClick={() => setIsSubmitted(false)} className="contact__btn-back">
                Renvoyer un message
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field">
                <label htmlFor="name" className="contact__label">Nom</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                  placeholder="Votre nom"
                />
                {errors.name && <span className="contact__error-msg">{errors.name}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="email" className="contact__label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                  placeholder="votre@email.com"
                />
                {errors.email && <span className="contact__error-msg">{errors.email}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="message" className="contact__label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`contact__textarea ${errors.message ? 'contact__textarea--error' : ''}`}
                  placeholder="Votre message..."
                  rows={6}
                />
                {errors.message && <span className="contact__error-msg">{errors.message}</span>}
              </div>

              <button type="submit" className="contact__btn">
                Envoyer →
              </button>
            </form>
          )}

          <div className="contact__info">
            <div className="contact__block">
              <span className="contact__block-label">Email</span>
              <a href="mailto:robin.estebe8@gmail.com" className="contact__block-value">
                robin.estebe8@gmail.com
              </a>
            </div>
            <div className="contact__block">
              <span className="contact__block-label">GitHub</span>
              <a href="https://github.com/Kayyro" target="_blank" rel="noopener noreferrer" className="contact__block-value">
                github.com/RobinE0810
              </a>
            </div>
            <div className="contact__block">
              <span className="contact__block-label">Localisation</span>
              <span className="contact__block-value">Marseille, France</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;