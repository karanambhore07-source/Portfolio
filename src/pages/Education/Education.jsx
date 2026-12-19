import { FaGraduationCap } from "react-icons/fa"
import "./Education.css"

function Education(){
  return(
    <section className="education-section" id="education">
      <div className="education-section-title">
        <h2>Education</h2>
      </div>

      <article className="education-card">
        <FaGraduationCap className="education-icon" aria-hidden="true" />
        <h3>B.E. in Information Technology</h3>
        <h4>Anuradha College of Engineering &amp; Technology</h4>

        <div className="education-details">
          <p><strong>Duration:</strong> 2022 – 2026</p>
          <p><strong>CGPA:</strong> 7.0</p>
          <p><strong>Status:</strong> Graduate</p>
        </div>

        <div className="education-coursework">
          <h4>Relevant Coursework</h4>
          <ul>
            <li>Programming with Python</li>
            <li>Database Management Systems (DBMS)</li>
            <li>Data Structures</li>
            <li>Software Engineering</li>
            <li>Web Development</li>
            <li>Data Analytics</li>
          </ul>
        </div>
      </article>
    </section>
  )
}

export default Education
