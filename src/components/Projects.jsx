import { ExternalLink, GitFork } from "lucide-react";
import "./Projects.css";

function Projects() {
 
  const projects = [
    {
      title: "CommerceIQ – React Admin Dashboard",
      category: "React Application",
      description:
        "A responsive React admin dashboard featuring REST API integration, product CRUD operations, dynamic search, category filtering, pagination and reusable UI components.",
      technologies: [
        "React.js",
        "JavaScript",
        "CSS3",
        "REST API",
        "React Router",
        "Vite",
      ],
      status: "Ongoing",
      live: "https://commerceiq-dashboard-one.vercel.app/",
      github: "https://github.com/vickysm123/commerceiq-dashboard",
    },
    {
      title: "Music Player",
      category: "Full Stack Web Application",
      description:
        "A full-stack music player built with React and Express. It serves songs through a REST API and includes playback controls, a progress bar and volume control.",
      technologies: ["React.js", "Node.js", "JavaScript", "CSS"],
      status: "Completed",
      github: "https://github.com/vickysm123/music-player",
      live: "https://music-player-xi-self.vercel.app/",
    },
    {
      title: "Ecolife Developers",
      category: "Real Estate",
      description:
        "A real estate website developed with enquiry forms, interactive elements and performance improvements",
      technologies: ["React", "JavaScript", "REST API"],
      status: "Completed",
      github: "",
      live: "https://www.ecolifedevelopers.com/ecolife-eon-varthur/",
    },
    {
      title: "Techmech Cranes",
      category: "Professional Work",
      description:
        "Developed responsive business websites with enquiry forms, interactive elements and performance improvements.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      status: "Completed",
      github: "",
      live: "https://techmechcranes.com/",
    },
    {
      title: "Elmag Transformers",
      category: "Professional Work",
      description:
        "Developed responsive business websites with enquiry forms, interactive elements and performance improvements.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP"],
      status: "Completed",
      github: "",
      live: "https://www.elmagtransformers.com/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-label">MY RECENT WORK</p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <p className="projects-description">
          A selection of projects that demonstrate my frontend development
          skills.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
               
              <div className="project-links">
                <span
  className={`project-status ${
    project.status === "Ongoing" ? "ongoing" : "completed"
  }`}
>
  {project.status}
</span>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} source code`}
                  >
                    <GitFork size={19} />
                    GitHub
                  </a>
                )}

                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    <ExternalLink size={19} />
                    Live Website
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
