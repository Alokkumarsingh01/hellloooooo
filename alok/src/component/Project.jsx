import React from "react";
import { FaDocker, FaAws, FaLinux, FaPython } from "react-icons/fa";
import { SiGithubactions, SiMongodb } from "react-icons/si";
import "./project.css";

const Projects = () => {
  const projects = [
    {
      icon: <><FaDocker /> <SiGithubactions /></>,
      title: "Basic CI/CD Setup",
      description:
        "Created a simple CI/CD pipeline using GitHub Actions to automatically build and test a sample Node.js application.",
      tech: "GitHub Actions, Git"
    },
      {
  icon: <FaPython />,
  title: "Banking Management System (Python)",
  description:
    "Developed a console-based banking management system using Python. Implemented features like account creation, deposit, withdrawal, and balance checking using functions and basic file handling.",
  tech: "Python, File Handling, OOP Basics"
},
 {
  icon: <FaPython />,
  title: "Number Guess Game (Python)",
  description:
    "Developed a simple console-based number guessing game in Python where the user attempts to guess a randomly generated number with limited attempts and feedback hints.",
  tech: "Python, Random Module, Conditional Statements, Loops"
}
    
  ];

  return (
    <section className="projects" id="projects">
      <h2>My DevOps Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech">{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;