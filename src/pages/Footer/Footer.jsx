import "./Footer.css"
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer(){

  return(

    <footer className="footer">

      <div className="footer-container">

        <p>© 2026 Karan Ambhore</p>

        <div className="social-icons">

          <a href="https://github.com/karanambhore07-source" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
          <a href="https://linkedin.com/in/karan-ambhore07" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>

        </div>

      </div>

    </footer>

  )

}

export default Footer;