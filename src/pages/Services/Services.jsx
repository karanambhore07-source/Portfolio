import "./Services.css"
import { useState } from "react"

function Services(){
  const [showITROOTSDetails, setShowITROOTSDetails] = useState(false)
  const [showEurocoreDetails, setShowEurocoreDetails] = useState(false)

  return(
    <section className="services" id="experience">

      <div className="title">
        <h2>Experience</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <span className="experience-date">6 Months</span>
          <h3>Data Science with Generative AI Intern</h3>
          <h4>ITROOTS Pvt. Ltd., Pune</h4>
          <p>Built Python solutions using OOP and EDA, analyzed data with NumPy and Pandas, created visualizations, and applied machine learning workflows.</p>
          <button
            type="button"
            className="experience-button"
            onClick={() => setShowITROOTSDetails(true)}
          >
            View More Information
          </button>
        </div>

        <div className="service-card">
          <span className="experience-date">3 Months | Completed April 2026</span>
          <h3>Full Stack Python Intern</h3>
          <h4>Eurocore Technology Pvt. Ltd.</h4>
          <p>Built and tested full stack Python applications, integrated MySQL databases, and followed SDLC practices for debugging and testing.</p>
          <button
            type="button"
            className="experience-button"
            onClick={() => setShowEurocoreDetails(true)}
          >
            View More Information
          </button>
        </div>

      </div>

      {showITROOTSDetails && (
        <div className="experience-modal" role="dialog" aria-modal="true" aria-labelledby="itroots-title">
          <div className="experience-modal-card">
            <button
              type="button"
              className="experience-modal-close"
              aria-label="Close experience details"
              onClick={() => setShowITROOTSDetails(false)}
            >
              ×
            </button>
            <span className="experience-date">Data Science with Generative AI</span>
            <h3 id="itroots-title">Data Science Intern | ITROOTS, Pune</h3>
            <ul>
              <li>Completed hands-on internship training in Data Science and Generative AI.</li>
              <li>Developed practical programming skills using Python for data analysis and manipulation.</li>
              <li>Worked with NumPy and Pandas for data processing, cleaning, and numerical computations.</li>
              <li>Used Matplotlib and Seaborn to create visualizations and identify meaningful patterns in datasets.</li>
              <li>Performed Exploratory Data Analysis to understand distributions, trends, correlations, and business insights.</li>
              <li>Learned data preprocessing, handling missing values, and identifying duplicate records.</li>
              <li>Gained foundational knowledge of Machine Learning algorithms and model-building concepts.</li>
              <li>Explored Generative AI fundamentals and their applications in real-world problem-solving.</li>
              <li>Practiced working with real-world datasets and developing analytical solutions.</li>
              <li>Improved problem-solving, analytical thinking, and technical skills through practical assignments.</li>
            </ul>
            <p>
              During my Data Science with Generative AI internship training at ITROOTS,
              Pune, I gained practical experience in Python programming and data analysis.
              I worked with Pandas and NumPy for data manipulation and Matplotlib and
              Seaborn for data visualization. I also performed Exploratory Data Analysis,
              handled missing values, cleaned datasets, and identified useful patterns.
              Additionally, I learned Machine Learning fundamentals and explored
              Generative AI concepts. This training helped me understand how data is
              collected, cleaned, analyzed, and transformed into meaningful business insights.
            </p>
          </div>
        </div>
      )}

      {showEurocoreDetails && (
        <div className="experience-modal" role="dialog" aria-modal="true" aria-labelledby="eurocore-title">
          <div className="experience-modal-card">
            <button
              type="button"
              className="experience-modal-close"
              aria-label="Close experience details"
              onClick={() => setShowEurocoreDetails(false)}
            >
              ×
            </button>
            <span className="experience-date">3 Months | April 2026 - June 2026</span>
            <h3 id="eurocore-title">Full Stack Python Intern | Eurocore Technology Pvt. Ltd.</h3>
            <ul>
              <li>Completed 3-month internship training in Full Stack Python Development.</li>
              <li>Gained practical knowledge of Python programming and object-oriented programming (OOP).</li>
              <li>Learned front-end development using HTML, CSS, and JavaScript.</li>
              <li>Worked with backend development concepts using Python and Flask.</li>
              <li>Learned database management and SQL fundamentals.</li>
              <li>Practiced developing dynamic web applications and handling backend functionality.</li>
              <li>Improved problem-solving, debugging, and application development skills.</li>
            </ul>
            <p>
              I completed a 3-month Full Stack Python internship training at Eurocore
              Technology Pvt. Ltd. During this training, I learned Python programming,
              HTML, CSS, JavaScript, Flask, and SQL. I gained an understanding of
              frontend and backend development, database connectivity, and web
              application development. This experience helped me strengthen my
              programming knowledge and practical development skills.
            </p>
          </div>
        </div>
      )}

      </section>
  )

}

export default Services;