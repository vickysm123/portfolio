
import {
  Code2,
  Palette,
  FileCode,
  Atom,
  Wind,
  Database,
  GitBranch,
  GitFork,
} from "lucide-react";

import "./Skills.css";

function Skills() {
  const skills = [
    { name: "HTML5", icon: Code2 },
    { name: "CSS3", icon: Palette },
    { name: "JavaScript", icon: FileCode },
    { name: "React.js", icon: Atom },
    { name: "Bootstrap", icon: Code2 },
    { name: "Tailwind CSS", icon: Wind },
    { name: "PHP", icon: Database },
    { name: "Git", icon: GitBranch },
    { name: "GitHub", icon: GitFork },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-label">MY EXPERTISE</p>

        <h2>
          Technical <span>Skills</span>
        </h2>

        <p className="skills-description">
          Technologies and tools I use to build
          responsive and user-friendly web applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div className="skill-card" key={skill.name}>
                <Icon size={32} strokeWidth={1.7} />
                <h3>{skill.name}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
