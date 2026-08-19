import profilePic from "../assets/cynthia.jpg";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1>Cynthia Louisa Kodzo</h1>

        <h3>Registered Nurse</h3>

        <h4 className="subtitle">
        Patient Care • Clinical Practice • Professional Development
        </h4>

        <p>
          I am a dedicated and intentional nursing professional committed to
          providing compassionate patient care, maintaining professional
          standards, and continuously developing my clinical and professional
          skills.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="contact-btn">
            Contact Me
          </a>

          <a
            href="https://wa.me/233599554510"
            target="_blank"
            rel="noreferrer"
            className="download-btn"
          >
            WhatsApp
          </a>
        </div>

        <div className="social-icons">
          <a href="tel:+233599554510" aria-label="Call Cynthia">
            <FaPhone />
          </a>

          <a
            href="https://wa.me/233599554510"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Cynthia"
          >
            <FaWhatsapp />
          </a>

          <a
            href="mailto:agbavorcynthia37@gmail.com"
            aria-label="Email Cynthia"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={profilePic} alt="Cynthia L. Kodzo" />
      </div>
    </section>
  );
}

export default Hero;
