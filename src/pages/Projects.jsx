
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    category: "FULL STACK · IN PROGRESS",
    title: "AI Travel Planner",
    description:
      "An intelligent travel planning application that helps users discover destinations based on budget and personal interests.",
    tech: ["React", "Node.js", "Express", "PostgreSQL"]
  },
  {
    id: 2,
    category: "FRONTEND DEVELOPMENT",
    title: "JavaScript Projects",
    description:
      "A collection of interactive web applications built while practicing JavaScript and modern frontend development.",
    tech: ["HTML", "CSS", "JavaScript"]
  },
  {
    id: 3,
    category: "PERSONAL PROJECT",
    title: "Developer Portfolio",
    description:
      "A personal website presenting my background, technical skills, projects and development journey.",
    tech: ["React", "CSS", "JavaScript"]
  },
  {
    id: 4,
    category: "BACKEND DEVELOPMENT",
    title: "Backend Experiments",
    description:
      "Small experiments focused on REST APIs, server-side development and database management.",
    tech: ["Node.js", "Express", "PostgreSQL"]
  }
];

function Projects() {
  return (
    <section className="wrap section projects-page">
      <span className="section-label">SELECTED WORK</span>

      <h1>
        Things I've
        <br />
        been building<span className="hero-dot">.</span>
      </h1>

      <p className="projects-intro">
        A selection of projects, experiments and ideas
        from my development journey.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-top">
              <span className="project-number">
                / 0{project.id}
              </span>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <Link to={`/projects/${project.id}`}>
              Explore project <span>↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
