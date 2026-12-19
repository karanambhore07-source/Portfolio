import "./Project.css";

const projects = [
  {
    title: "SmartBiz AI – Retail Sales Analytics Platform",
    desc: "Developed a Python-based retail analytics platform featuring automated data cleaning, interactive Flask dashboards, MySQL integration, machine learning-based revenue prediction, and Power BI reporting.",
    skills: ["Python", "Flask", "Pandas", "NumPy", "Scikit-learn", "MySQL", "JavaScript", "Power BI"],
    github: "https://github.com/karanambhore07-source/SmartBiz-AI"
  },

  {
    title: "Offline GenAI Chatbot – Local AI Assistant",
    desc: "Built an offline Generative AI chatbot using Python, PyTorch, and Hugging Face Transformers, implementing local LLM inference, conversational context management, and CPU-based text generation using SmolLM2-360M-Instruct.",
    skills: ["Python", "PyTorch", "Hugging Face Transformers", "LLM", "Jupyter Notebook"],
    github: "https://github.com/karanambhore07-source/Orbit-AI"
  },

  {
    title: "Customer Churn Analysis and Customer Intelligence",
    desc: "Performed customer data analysis using Python, Pandas, NumPy, and SQL, applying data cleaning, feature engineering, exploratory data analysis (EDA), and visualization to identify customer behavior patterns and support data-driven retention insights.",
    skills: ["Python", "Pandas", "NumPy", "SQL", "SQLite", "Matplotlib", "Seaborn"],
    github: "https://github.com/karanambhore07-source/Churn-Analysis-and-Customer-Intelligence"
  }
];

export default function Project() {

  return (

    <section className="project reveal" id="project">

      <div className="title">
        <h2>Project</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="btns">

              <a href={project.github} className="btn" target="_blank" rel="noreferrer">
                GitHub
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}