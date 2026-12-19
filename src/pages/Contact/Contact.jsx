import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:karanambhore07@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}

        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            Open to AI/ML and Junior Python Developer opportunities.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon"/>
            <a href="mailto:karanambhore07@gmail.com">karanambhore07@gmail.com</a>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon"/>
            <a href="tel:+917058308510">+91 70583 08510</a>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon"/>
            <span>Akola, Maharashtra, India</span>
          </div>

        </div>

        {/* RIGHT FORM */}

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            name="name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            name="email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="6"
            name="message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );

}

export default Contact;