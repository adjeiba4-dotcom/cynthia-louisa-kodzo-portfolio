function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p className="contact-text">
        I am open to legitimate nursing employment opportunities, professional
        collaborations, and other legitimate business opportunities. Please
        feel free to contact me through any of the channels below.
      </p>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">📞</div>
          <h3>Phone</h3>
          <a href="tel:+233599554510">
            +233 599 554 510
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">💬</div>
          <h3>WhatsApp</h3>
          <a
            href="https://wa.me/233599554510"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">✉️</div>
          <h3>Email</h3>
          <a href="mailto:agbavorcynthia37@gmail.com">
            agbavorcynthia37@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;