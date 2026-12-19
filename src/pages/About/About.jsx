import "./About.css";
import Skills from "./Skills";
import profileImage from "../../../public/img2.png";

function About() {
  return (
    <div className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        <div className="photo-card">
          <img src={profileImage} alt="Karan Ambhore" />
        </div>

        <div className="text-about">
          <p>
            My name is Karan Ambhore. I am a recently graduated Bachelor of Engineering student in Information Technology.
          </p>
          <p>
            I have completed training in Data Science with Generative AI from ITROOTS, Pune, where I gained practical knowledge of Python, NumPy, Pandas, Matplotlib, Seaborn, Exploratory Data Analysis, and Machine Learning.
          </p>
          <p>
            I also have knowledge of SQL, Power BI, and Excel. I have worked on projects such as SmartBiz-AI, a retail sales analytics platform, and Customer Churn Analysis and Prediction, where I applied my technical skills to solve real-world business problems.
          </p>
          <p>
            My primary career interests are <strong>Python Developer, Data Analytics, Data Science, and Artificial Intelligence/Machine Learning (AI/ML)</strong>. I am passionate about developing Python-based Projects, analyzing data, building intelligent solutions, and exploring new technologies.
          </p>
          <p>
            I am a quick learner, hardworking, and always eager to improve my technical and problem-solving skills.
          </p>
          <p>
            My goal is to begin my professional career in the IT industry as a Python Developer or in a Data Analytics, Data Science, or AI/ML role, contribute to organizational success, and grow into a skilled IT professional.
          </p>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;