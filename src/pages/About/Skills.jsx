import "./Skills.css";

function Skills(){
  const skills = [
    "Python", "OOP", "SQL", "MySQL", "NumPy", "Pandas",
    "Matplotlib", "Seaborn", "Scikit-learn", "Machine Learning",
    "Data Analysis", "Power BI", "Excel", "GitHub"
  ];

  return (
    <div className="skills">
      <h3>Technical Skills</h3>
      <div className="skills-slider">
        <div className="skills-track">
          {skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </div>
  )
}

export default Skills;