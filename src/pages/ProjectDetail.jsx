
import { useParams, Link } from "react-router-dom";

const projectData = {
  1: {
    title: "AI Travel Planner",
    category: "FULL STACK DEVELOPMENT",
    description:
      "An AI-powered travel planning application designed to help users discover destinations and organize trips based on their budget and interests.",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Sequelize"],
    status: "In Progress"
  },
  2: {
    title: "JavaScript Projects",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A collection of interactive web applications created to practice JavaScript, responsive design and browser APIs.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed"
  },
  3: {
    title: "Developer Portfolio",
    category: "PERSONAL PROJECT",
    description:
      "A personal portfolio website showcasing my background, technical skills, projects and journey as a developer.",
    technologies: ["React", "CSS", "JavaScript", "React Router"],
    status: "In Progress"
  },
  4: {
    title: "Backend Experiments",
    category: "BACKEND DEVELOPMENT",
    description:
      "A collection of experiments focused on REST APIs, server-side programming and database management.",
    technologies: ["Node.js", "Express.js", "PostgreSQL"],
    status: "Learning"
  }
};

function ProjectDetail() {
  const { id } = useParams();
  const project = projectData[id];

  if (!project) {
    return (
      <section className="wrap section">
        <h1>Project not found.</h1>
        <Link to="/projects">← Back to Projects</Link>
      </section>
    );
  }

  return (
    <section className="wrap section detail-page">
      <Link to="/projects" className="back-link">
        ← BACK TO PROJECTS
      </Link>

      <span className="section-label">{project.category}</span>

      <h1>
        {project.title}<span className="hero-dot">.</span>
      </h1>

      <div className="detail-layout">
        <div className="detail-description">
          <h2>Overview</h2>
          <p>{project.description}</p>
        </div>

        <div className="detail-info">
          <div>
            <span>STATUS</span>
            <h3>{project.status}</h3>
          </div>

          <div>
            <span>TECHNOLOGIES</span>
            <div className="tech-list">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;
