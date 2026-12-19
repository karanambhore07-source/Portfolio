import "./Hero.css";
import profileImage from "../../../public/img1.png";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">PYTHON DEVELOPER | DATA SCIENCE</p>
          <h1>Hi, I'm <span>Karan Ambhore</span></h1>
          <p className="hero-summary">
            Python developer building data products and machine learning solutions with end-to-end ownership from experimentation to deployment.
          </p>
          <div className="buttn">
            <a href="#contact" className="primary-btn">Get in Touch</a>
            <a href="#project" className="secondary-btn">View Projects</a>
          </div>
        </div>
        <div className="hero-photo">
          <img src={profileImage} alt="Karan Ambhore" />
        </div>
      </div>
    </section>
    
  );
}